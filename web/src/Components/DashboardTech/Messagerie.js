import React, { useState, useEffect } from 'react';
import { MdDelete } from 'react-icons/md';
import { IoArchive, IoArrowBack } from 'react-icons/io5';

const Messagerie = () => {
  const [activeConversation, setActiveConversation] = useState(null);
  const [message, setMessage] = useState('');
  const [deletedConversations, setDeletedConversations] = useState([]);
  const [archivedConversations, setArchivedConversations] = useState([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [conversationToDelete, setConversationToDelete] = useState(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false); // State to toggle chat modal visibility

  const [activeConversations, setActiveConversations] = useState([
    { id: 1, name: 'Henry Boyd', messages: ["Hey, How are you?", "What's up?"] },
    { id: 2, name: 'Marta Curtis', messages: ["Hello!", "Are you free later?"] },
    { id: 3, name: 'Philip Tucker', messages: ["Good morning!", "Are we still on for the meeting?"] },
    { id: 4, name: 'Emma Lee', messages: ["Hey there!", "Can we meet up this afternoon?"] },
    { id: 5, name: 'John Smith', messages: ["How's it going?", "Are we still on for dinner?"] },
    { id: 6, name: 'Sarah White', messages: ["Long time no see!", "Let's catch up soon!"] }
  ]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const selectConversation = (conversation) => {
    setActiveConversation(conversation);
    if (isMobileView) {
      setShowChatModal(true); // Show chat modal when a conversation is selected on mobile
    }
  };

  const goBackToList = () => {
    setActiveConversation(null);
    if (isMobileView) {
      setShowChatModal(false); // Hide chat modal when going back to conversation list on mobile
    }
  };

  const sendMessage = () => {
    if (message.trim() !== '') {
      setActiveConversation(prevState => ({
        ...prevState,
        messages: [...prevState.messages, message]
      }));
      setMessage('');
    }
  };

  const deleteConversationFromActive = (conversationId) => {
    const conversationToDelete = activeConversations.find((conv) => conv.id === conversationId);
    if (conversationToDelete) {
      setDeletedConversations((prev) => [...prev, conversationToDelete]);
    }
    setActiveConversations(prev => prev.filter(conversation => conversation.id !== conversationId));
  };

  const archiveConversation = (conversationId) => {
    const conversationToArchive = activeConversations.find((conv) => conv.id === conversationId);
    if (conversationToArchive) {
      setArchivedConversations(prev => [...prev, conversationToArchive]);
    }
    setActiveConversations(prev => prev.filter(conversation => conversation.id !== conversationId));
  };

  const deleteConversationFromArchived = (conversationId) => {
    const conversationToDelete = archivedConversations.find((conv) => conv.id === conversationId);
    if (conversationToDelete) {
      setDeletedConversations((prev) => [...prev, conversationToDelete]);
    }
    setArchivedConversations(prev => prev.filter(conversation => conversation.id !== conversationId));
  };

  const handleDeleteConversation = () => {
    if (conversationToDelete) {
      setDeletedConversations((prev) =>
        prev.filter((conversation) => conversation.id !== conversationToDelete.id)
      );
      setConversationToDelete(null);
      setShowDeleteConfirm(false);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setConversationToDelete(null);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 dark:text-black">
      {/* Sidebar - Conversations */}
      <div className="w-full md:w-80 bg-white p-6 shadow-xl rounded-xl flex flex-col md:h-full">
        <div className="text-3xl font-semibold text-[#132F132] mb-6 text-center">Messagerie</div>

        {/* Active Conversations */}
        <div className="mb-6">
          <div className="font-bold text-lg text-gray-700">Active Conversations</div>
          <div className="space-y-4 mt-4 max-h-96 overflow-y-auto">
            {activeConversations.map((conversation) => (
              <div key={conversation.id} className="flex items-center justify-between p-4 rounded-lg bg-white shadow-md hover:bg-indigo-100 transition-all duration-300">
                <button onClick={() => selectConversation(conversation)} className="flex items-center space-x-3 w-full">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-indigo-400 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {conversation.name[0]}
                  </div>
                  <div className="ml-3 text-md font-medium text-gray-800">{conversation.name}</div>
                </button>
                <button
                  onClick={() => deleteConversationFromActive(conversation.id)}
                  className="text-red-600 hover:text-red-700 transition-colors duration-300"
                  aria-label="Delete conversation"
                  title="Supprimer"
                >
                  <MdDelete size={24} />
                </button>
                <button
                  onClick={() => archiveConversation(conversation.id)}
                  className="text-gray-500 hover:text-gray-600 transition-colors duration-300"
                  aria-label="Archive conversation"
                  title="Archiver"
                >
                  <IoArchive size={24} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Archived Conversations */}
        <div className="mb-6">
          <div className="font-bold text-lg text-gray-700">Archived Conversations</div>
          <div className="space-y-4 mt-4">
            {archivedConversations.map((conversation) => (
              <div key={conversation.id} className="flex items-center justify-between p-4 rounded-lg bg-gray-100 shadow-md hover:bg-indigo-100 transition-all duration-300">
                <button onClick={() => selectConversation(conversation)} className="flex items-center space-x-3 w-full">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-gray-400 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {conversation.name[0]}
                  </div>
                  <div className="ml-3 text-md font-medium text-gray-800">{conversation.name}</div>
                </button>
                <button
                  onClick={() => deleteConversationFromArchived(conversation.id)}
                  className="text-red-600 hover:text-red-700 transition-colors duration-300"
                  aria-label="Delete conversation"
                  title="Supprimer"
                >
                  <MdDelete size={24} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Deleted Conversations */}
        <div className="mb-6">
          <div className="font-bold text-lg text-gray-700">Deleted Conversations</div>
          <div className="space-y-4 mt-4">
            {deletedConversations.map((conversation) => (
              <div key={conversation.id} className="flex items-center justify-between p-4 rounded-lg bg-red-100 shadow-md hover:bg-red-200 transition-all duration-300">
                <div className="flex items-center w-full">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-red-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {conversation.name[0]}
                  </div>
                  <div className="ml-3 text-md font-medium text-gray-800">{conversation.name}</div>
                </div>
                <button
                  onClick={() => {
                    setConversationToDelete(conversation);
                    setShowDeleteConfirm(true);
                  }}
                  className="text-red-600 hover:text-red-700 transition-colors duration-300"
                  aria-label="Delete conversation"
                  title="Supprimer définitivement"
                >
                  <MdDelete size={24} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 p-6 bg-gray-100 rounded-xl shadow-lg">
        {activeConversation ? (
          <div className="flex flex-col h-full">
            {/* Back Button on Mobile */}
            {isMobileView && (
              <button
                onClick={goBackToList}
                className="text-gray-600 hover:text-gray-800 mb-4 flex items-center space-x-2"
              >
                <IoArrowBack size={24} />
                <span>Retour</span>
              </button>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-6">
              {activeConversation.messages.map((msg, index) => (
                <div key={index} className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div
                    className={`max-w-xs p-3 rounded-lg text-sm ${index % 2 === 0 ? 'bg-white' : 'bg-indigo-200'}`}
                  >
                    <div>{msg}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 p-3 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Type a message..."
              />
              <button
                onClick={sendMessage}
                className="p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none"
                aria-label="Send message"
              >
                Send
              </button>
            </div>
          </div>
        ) : (
          <div className="flex justify-center items-center h-full text-gray-500">
            <span>Veuillez sélectionner une conversation pour commencer à discuter.</span>
          </div>
        )}
      </div>

      {/* Popup Confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-50 transition-opacity duration-300 ease-in-out">
          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm w-full transform transition-all scale-95 hover:scale-100">
            <h3 className="text-xl font-semibold text-red-600 mb-6 text-center">
              <span role="img" aria-label="delete">️</span> Supprimer définitivement cette conversation ?
            </h3>
            <div className="flex justify-between">
              <button
                onClick={handleCancelDelete}
                className="w-24 py-2 bg-gray-300 rounded-lg text-gray-800 font-semibold transition-colors duration-200 hover:bg-gray-400 focus:outline-none"
              >
                Annuler
              </button>
              <button
                onClick={handleDeleteConversation}
                className="w-24 py-2 bg-red-600 rounded-lg text-white font-semibold transition-colors duration-200 hover:bg-red-700 focus:outline-none"
              >
                Oui
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal (Mobile) */}
      {isMobileView && showChatModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-50 transition-opacity duration-300 ease-in-out">
          <div className="bg-white w-full h-full p-6 rounded-xl shadow-2xl transform transition-all scale-95 hover:scale-100">
            <div className="flex flex-col h-full">
              {/* Back Button on Mobile */}
              <button
                onClick={goBackToList}
                className="text-gray-600 hover:text-gray-800 mb-4 flex items-center space-x-2"
              >
                <IoArrowBack size={24} />
                <span>Retour</span>
              </button>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-6">
                {activeConversation.messages.map((msg, index) => (
                  <div key={index} className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                    <div
                      className={`max-w-xs p-3 rounded-lg text-sm ${index % 2 === 0 ? 'bg-white' : 'bg-indigo-200'}`}
                    >
                      <div>{msg}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 p-3 border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Type a message..."
                />
                <button
                  onClick={sendMessage}
                  className="p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none"
                  aria-label="Send message"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Messagerie;
