import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, MessageCircle, Video, UserPlus, Search } from 'lucide-react';
import toast from 'react-hot-toast';

const FriendsPage = () => {
  const navigate = useNavigate();
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchFriends();
  }, []);

  const fetchFriends = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/users/friends', {
        method: 'GET',
        credentials: 'include',
      });
      
      if (response.ok) {
        const data = await response.json();
        setFriends(data || []);
      } else {
        // If endpoint doesn't exist, use mock data for now
        setFriends([
          {
            _id: '1',
            fullName: 'John Doe',
            username: 'johndoe',
            profilePic: 'https://via.placeholder.com/48',
            isOnline: true,
          },
          {
            _id: '2',
            fullName: 'Jane Smith',
            username: 'janesmith',
            profilePic: 'https://via.placeholder.com/48',
            isOnline: false,
          },
        ]);
      }
    } catch (error) {
      console.error('Error fetching friends:', error);
      toast.error('Failed to load friends');
    } finally {
      setLoading(false);
    }
  };

  const handleStartChat = (friend) => {
    navigate(`/chat/${friend._id}`);
  };

  const handleStartCall = (friend) => {
    navigate(`/call/${friend._id}`);
  };

  const filteredFriends = friends.filter(friend =>
    friend.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    friend.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-base-300">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Users size={24} className="text-primary" />
            <h1 className="text-2xl font-bold">Friends</h1>
          </div>
          <button className="btn btn-primary btn-sm">
            <UserPlus size={16} />
            Add Friend
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
          <input
            type="text"
            placeholder="Search friends..."
            className="input input-bordered w-full pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Friends List */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredFriends.length === 0 ? (
          <div className="text-center py-20">
            <Users size={80} className="mx-auto text-base-content/30 mb-4" />
            <h2 className="text-xl font-semibold mb-2">
              {searchTerm ? 'No friends found' : 'No friends yet'}
            </h2>
            <p className="text-base-content/70">
              {searchTerm 
                ? 'Try searching with a different term'
                : 'Start connecting with people to see them here!'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFriends.map((friend) => (
              <div key={friend._id} className="card bg-base-100 shadow-sm border border-base-300">
                <div className="card-body p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="avatar">
                        <div className="w-12 rounded-full">
                          <img
                            src={friend.profilePic || "https://via.placeholder.com/48"}
                            alt={friend.fullName}
                          />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-base">{friend.fullName}</h3>
                        <p className="text-sm text-base-content/70">@{friend.username}</p>
                        <div className="flex items-center space-x-1 mt-1">
                          <div 
                            className={`w-2 h-2 rounded-full ${
                              friend.isOnline ? 'bg-green-500' : 'bg-gray-400'
                            }`}
                          />
                          <span className="text-xs text-base-content/70">
                            {friend.isOnline ? 'Online' : 'Offline'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button 
                        className="btn btn-ghost btn-sm"
                        onClick={() => handleStartChat(friend)}
                        title="Start Chat"
                      >
                        <MessageCircle size={16} />
                      </button>
                      <button 
                        className="btn btn-ghost btn-sm"
                        onClick={() => handleStartCall(friend)}
                        title="Start Video Call"
                      >
                        <Video size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FriendsPage;