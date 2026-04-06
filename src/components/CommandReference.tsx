'use client';

import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getMessages } from '../lib/i18n';
import { commandReferences, getCommandsByCategory, searchCommands, CommandCategory } from '../lib/commandReference';

interface CommandReferenceProps {
  isOpen: boolean;
  onClose: () => void;
  initialCommand?: string;
}

export const CommandReference: React.FC<CommandReferenceProps> = ({
  isOpen,
  onClose,
  initialCommand
}) => {
  const { language } = useLanguage();
  const messages = useMemo(() => getMessages(language), [language]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CommandCategory | 'all'>('all');
  const [selectedCommand, setSelectedCommand] = useState<string | null>(initialCommand || null);

  const filteredCommands = useMemo(() => {
    let commands = commandReferences;

    if (selectedCategory !== 'all') {
      commands = getCommandsByCategory(selectedCategory);
    }

    if (searchQuery.trim()) {
      commands = searchCommands(searchQuery);
    }

    return commands;
  }, [searchQuery, selectedCategory]);

  const selectedCommandData = selectedCommand
    ? commandReferences.find(cmd => cmd.id === selectedCommand)
    : null;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-hidden">
        <div className="flex h-full">
          {/* Sidebar */}
          <div className="w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {messages.reference.title}
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  ✕
                </button>
              </div>

              {/* Search */}
              <input
                type="text"
                placeholder={messages.reference.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as CommandCategory | 'all')}
                className="w-full mt-3 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">{messages.reference.allCategories}</option>
                {Object.entries(messages.reference.categories).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>

            {/* Command List */}
            <div className="flex-1 overflow-y-auto">
              {filteredCommands.length === 0 ? (
                <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                  {messages.reference.noResults}
                </div>
              ) : (
                filteredCommands.map((command) => (
                  <button
                    key={command.id}
                    onClick={() => setSelectedCommand(command.id)}
                    className={`w-full text-left p-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                      selectedCommand === command.id
                        ? 'bg-blue-50 dark:bg-blue-900 border-blue-200 dark:border-blue-700'
                        : ''
                    }`}
                  >
                    <div className="font-mono text-sm font-semibold text-gray-900 dark:text-white">
                      {command.command}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {command.translations[language]?.shortDescription || command.translations.en.shortDescription}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            {selectedCommandData ? (
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {selectedCommandData.command}
                </h3>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                  {selectedCommandData.translations[language]?.title || selectedCommandData.translations.en.title}
                </p>

                <div className="space-y-6">
                  {/* Syntax */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {messages.reference.syntax}
                    </h4>
                    <code className="block bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded text-sm font-mono">
                      {selectedCommandData.syntax}
                    </code>
                  </div>

                  {/* Explanation */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {messages.ui.explainSolution}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      {selectedCommandData.translations[language]?.explanation || selectedCommandData.translations.en.explanation}
                    </p>
                  </div>

                  {/* Common Flags */}
                  {selectedCommandData.flags.length > 0 && (
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {messages.reference.commonFlags}
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                        {selectedCommandData.flags.map((flag, index) => (
                          <li key={index}>{flag}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Examples */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {messages.reference.examples}
                    </h4>
                    <div className="space-y-4">
                      {selectedCommandData.examples.map((example, index) => {
                        // Defensive: handle legacy string examples (should not exist)
                        if (typeof example === 'string') {
                          return null;
                        }
                        // Defensive: if command is missing, show a warning
                        const commandLine = example.command || '[MISSING COMMAND]';
                        const explanation = example.explanation?.[language] || example.explanation?.en || '';
                        let result: string | undefined = undefined;
                        if ('result' in example && example.result && typeof example.result === 'object') {
                          const resObj = example.result as Record<string, string>;
                          result = resObj[language] || resObj['en'];
                        }
                        return (
                          <div key={index} className="space-y-1">
                            <code className="block bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded text-sm font-mono text-gray-900 dark:text-white">
                              {commandLine}
                            </code>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {explanation}
                            </p>
                            {result && (
                              <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded px-3 py-2 mt-1">
                                <span className="block text-xs font-mono text-gray-700 dark:text-gray-300">{result}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Common Mistakes */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {messages.reference.commonMistakes}
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                      {(selectedCommandData.translations[language]?.commonMistakes || selectedCommandData.translations.en.commonMistakes).map((mistake, index) => (
                        <li key={index}>{mistake}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Thinking Tip */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {messages.reference.thinkingTip}
                    </h4>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">
                      {selectedCommandData.translations[language]?.thinkingTip || selectedCommandData.translations.en.thinkingTip}
                    </p>
                  </div>

                  {/* Related Commands */}
                  {selectedCommandData.relatedCommands.length > 0 && (
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {messages.reference.relatedCommands}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCommandData.relatedCommands.map((cmd, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedCommand(cmd)}
                            className="px-3 py-1 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                          >
                            {cmd}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
                <div className="text-center">
                  <div className="text-4xl mb-4">📚</div>
                  <p>{messages.reference.title}</p>
                  <p className="text-sm mt-2">Select a command to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};