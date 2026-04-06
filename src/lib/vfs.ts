export type FsFile = {
  type: 'file';
  name: string;
  content: string;
  mode: string;
  owner: string;
  group: string;
  hidden?: boolean;
};

export type FsDirectory = {
  type: 'dir';
  name: string;
  children: FsNode[];
  mode: string;
  owner: string;
  group: string;
  hidden?: boolean;
};

export type FsNode = FsFile | FsDirectory;

export function cloneNode(node: FsNode): FsNode {
  if (node.type === 'file') {
    return { ...node };
  }
  return {
    ...node,
    children: node.children.map(cloneNode),
  };
}

export function createFile(name: string, content = '', hidden = false): FsFile {
  return {
    type: 'file',
    name,
    content,
    mode: 'rw-r--r--',
    owner: 'user',
    group: 'users',
    hidden,
  };
}

export function createDirectory(name: string, hidden = false): FsDirectory {
  return {
    type: 'dir',
    name,
    children: [],
    mode: 'rwxr-xr-x',
    owner: 'user',
    group: 'users',
    hidden,
  };
}

export function createDefaultFilesystem(): FsDirectory {
  return createDirectory('', false);
}

export function normalizePath(cwd: string, target: string): string {
  if (!target || target === '') return cwd;
  const base = target.startsWith('/') ? '/' : cwd;
  const parts = (base + '/' + target).split('/');
  const stack: string[] = [];

  for (const part of parts) {
    if (part === '' || part === '.') continue;
    if (part === '..') {
      if (stack.length > 0) stack.pop();
      continue;
    }
    stack.push(part);
  }

  return '/' + stack.join('/');
}

export function getPathParts(path: string): string[] {
  return path === '/' ? [] : path.replace(/^\//, '').split('/').filter(Boolean);
}

export function getNodeAtPath(root: FsDirectory, path: string): FsNode | null {
  const parts = getPathParts(path);
  let node: FsNode = root;

  for (const part of parts) {
    if (node.type !== 'dir') return null;
    const next: FsNode | undefined = node.children.find((child) => child.name === part);
    if (!next) return null;
    node = next;
  }

  return node;
}

export function getParentDirectory(root: FsDirectory, path: string): FsDirectory | null {
  const parts = getPathParts(path);
  if (parts.length === 0) return root;
  const parentPath = '/' + parts.slice(0, -1).join('/');
  const parent = getNodeAtPath(root, parentPath);
  return parent && parent.type === 'dir' ? parent : null;
}

export function listDirectory(node: FsDirectory, showHidden = false): FsNode[] {
  return node.children.filter((child) => showHidden || !child.hidden);
}

export function fileExists(root: FsDirectory, path: string): boolean {
  return getNodeAtPath(root, path) !== null;
}

export function isDirectory(root: FsDirectory, path: string): boolean {
  const node = getNodeAtPath(root, path);
  return node?.type === 'dir';
}

export function writeFile(root: FsDirectory, path: string, content: string, owner = 'user', group = 'users') {
  const parent = getParentDirectory(root, path);
  if (!parent) return false;
  const name = getPathParts(path).pop() || '';
  const existing = parent.children.find((child) => child.name === name);
  if (existing && existing.type === 'dir') return false;
  const fileNode: FsFile = {
    type: 'file',
    name,
    content,
    mode: 'rw-r--r--',
    owner,
    group,
    hidden: name.startsWith('.'),
  };
  if (existing) {
    parent.children = parent.children.map((child) => (child.name === name ? fileNode : child));
  } else {
    parent.children.push(fileNode);
  }
  return true;
}

export function makeDirectory(root: FsDirectory, path: string): boolean {
  const parent = getParentDirectory(root, path);
  if (!parent) return false;
  const name = getPathParts(path).pop() || '';
  if (parent.children.some((child) => child.name === name)) return false;
  parent.children.push(createDirectory(name, name.startsWith('.')));
  return true;
}

export function removeNode(root: FsDirectory, path: string): boolean {
  const parent = getParentDirectory(root, path);
  if (!parent) return false;
  const name = getPathParts(path).pop() || '';
  const index = parent.children.findIndex((child) => child.name === name);
  if (index === -1) return false;
  parent.children.splice(index, 1);
  return true;
}

export function copyNode(root: FsDirectory, sourcePath: string, targetPath: string): boolean {
  const source = getNodeAtPath(root, sourcePath);
  if (!source) return false;
  const destination = getParentDirectory(root, targetPath);
  if (!destination) return false;
  const targetName = getPathParts(targetPath).pop() || '';
  const cloned = cloneNode(source);
  cloned.name = targetName;
  if (destination.children.some((child) => child.name === targetName)) {
    destination.children = destination.children.map((child) => (child.name === targetName ? cloned : child));
  } else {
    destination.children.push(cloned);
  }
  return true;
}

export function moveNode(root: FsDirectory, sourcePath: string, targetPath: string): boolean {
  const source = getNodeAtPath(root, sourcePath);
  if (!source) return false;
  const destParent = getParentDirectory(root, targetPath);
  if (!destParent) return false;
  const targetName = getPathParts(targetPath).pop() || '';
  const sourceParent = getParentDirectory(root, sourcePath);
  if (!sourceParent) return false;
  sourceParent.children = sourceParent.children.filter((child) => child !== source);
  const moved = cloneNode(source);
  moved.name = targetName;
  destParent.children.push(moved);
  return true;
}

export function nodeToLongFormat(node: FsNode): string {
  const mode = node.mode;
  const owner = node.owner;
  const group = node.group;
  const size = node.type === 'file' ? node.content.length : node.children.length * 4;
  const name = node.name + (node.type === 'dir' ? '/' : '');
  return `${mode} 1 ${owner} ${group} ${size.toString().padStart(5, ' ')} ${name}`;
}

export function findNodes(root: FsDirectory, startPath: string, namePattern: string): string[] {
  const start = getNodeAtPath(root, startPath);
  if (!start || start.type !== 'dir') return [];
  const results: string[] = [];
  const search = namePattern.toLowerCase();

  function walk(node: FsDirectory, path: string) {
    for (const child of node.children) {
      const childPath = `${path}/${child.name}`.replace('//', '/');
      if (child.name.toLowerCase().includes(search)) {
        results.push(childPath);
      }
      if (child.type === 'dir') walk(child, childPath);
    }
  }

  walk(start, startPath === '/' ? '' : startPath);
  return results;
}

export function getDirectoryEntries(root: FsDirectory, path: string, showHidden = false): FsNode[] {
  const node = getNodeAtPath(root, path);
  if (!node || node.type !== 'dir') return [];
  return listDirectory(node, showHidden);
}
