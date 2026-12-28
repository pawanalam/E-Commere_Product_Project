import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './UserProfile.css';

export default function UserProfile() {

    const [user, setUser] = useState(null);

    useEffect(() => {
        const getUser = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    "http://localhost:5000/api/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setUser(response.data.user);

            } catch (error) {
                console.log(error);
            }
        };

        getUser();
    }, []);

    if (!user) {
        return (
            <main className="profile-page">
                <div className="profile-loading" role="status">Loading your profile...</div>
            </main>
        );
    }

    return (
        <main className="profile-page">
            <section className="profile-shell" aria-labelledby="profile-title">
                <header className="profile-heading">
                    <p className="profile-eyebrow"><span /> Your account</p>
                    <h1 id="profile-title">A little more <em>you.</em></h1>
                    <p className="profile-intro">
                        Your personal details, all in one place.
                    </p>
                </header>

                <article className="profile-card">
                    <div className="profile-card-banner">
                        <span className="profile-banner-orb profile-banner-orb-one" />
                        <span className="profile-banner-orb profile-banner-orb-two" />
                        <span className="profile-banner-label">MEMBER PROFILE</span>
                    </div>

                    <div className="profile-card-content">
                        <div className="profile-avatar" aria-hidden="true">
                            {user.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div className="profile-identity">
                            <span className="profile-member-tag"><span /> Shpoee member</span>
                            <h2>{user.name}</h2>
                            <p>Your account details</p>
                        </div>
                        <span className="profile-sparkle" aria-hidden="true">✦</span>

                        <div className="profile-divider" />

                        <div className="profile-details">
                            <div className="profile-detail">
                                <span className="profile-detail-icon" aria-hidden="true">@</span>
                                <div>
                                    <span className="profile-detail-label">Email address</span>
                                    <p>{user.email}</p>
                                </div>
                            </div>
                            <div className="profile-detail profile-detail-account">
                                <span className="profile-detail-icon" aria-hidden="true">✓</span>
                                <div>
                                    <span className="profile-detail-label">Account status</span>
                                    <p>Active</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
                <p className="profile-note"><span aria-hidden="true">✧</span> A thoughtful shopping experience starts with you.</p>
            </section>
        </main>
    );
}