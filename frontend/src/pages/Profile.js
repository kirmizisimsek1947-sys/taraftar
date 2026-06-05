import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { usersAPI } from '../services/api';
import '../styles/Profile.css';

function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await usersAPI.getUserProfile(id);
      setUser(response.data);
    } catch (err) {
      setError('Profil yüklenirken hata oluştu');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  if (error || !user) {
    return <div className="error-message">{error || 'Kullanıcı bulunamadı'}</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img
          src={user.profilePicture || '/default-avatar.png'}
          alt={user.username}
          className="profile-avatar"
        />
        
        <div className="profile-info">
          <h1>{user.username}</h1>
          <p className="profile-email">{user.email}</p>
          
          {user.favoriteTeam && (
            <p className="profile-team">⚽ Favori Takım: {user.favoriteTeam}</p>
          )}
          
          <div className="profile-stats">
            <div className="stat">
              <span className="stat-value">{user.reputation}</span>
              <span className="stat-label">İtibar</span>
            </div>
            <div className="stat">
              <span className="stat-value">
                {new Date(user.joinDate).toLocaleDateString('tr-TR')}
              </span>
              <span className="stat-label">Katılım Tarihi</span>
            </div>
          </div>
        </div>
      </div>

      {user.bio && (
        <div className="profile-bio">
          <h3>Hakkında</h3>
          <p>{user.bio}</p>
        </div>
      )}

      <div className="profile-preferences">
        <h3>Bildirim Tercihleri</h3>
        <div className="preference">
          <span>Email Bildirimleri</span>
          <span>{user.preferences?.emailNotifications ? '✅' : '❌'}</span>
        </div>
        <div className="preference">
          <span>Forum Bildirimleri</span>
          <span>{user.preferences?.forumNotifications ? '✅' : '❌'}</span>
        </div>
        <div className="preference">
          <span>Maç Bildirimleri</span>
          <span>{user.preferences?.matchNotifications ? '✅' : '❌'}</span>
        </div>
      </div>
    </div>
  );
}

export default Profile;
