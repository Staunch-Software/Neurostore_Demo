import React from 'react';
import { Link } from 'react-router-dom';
import { LIVE_REVIEWER, TEAM } from '../authors';

const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

// "Written by the team" plus, once confirmed, "Reviewed for accuracy by <person>".
export default function Byline() {
    return (
        <div className="byline">
            <div className="byline-item">
                <span>
                    <span className="byline-label">Written by</span>
                    <span className="byline-name">{TEAM.name}</span>
                </span>
            </div>
            {LIVE_REVIEWER && (
                <div className="byline-item">
                    <span className="byline-avatar" aria-hidden="true">{initials(LIVE_REVIEWER.name)}</span>
                    <span>
                        <span className="byline-label">Reviewed for accuracy by</span>
                        <Link className="byline-name byline-link" to={`/author/${LIVE_REVIEWER.slug}`}>{LIVE_REVIEWER.name}</Link>
                        <span className="byline-role">{LIVE_REVIEWER.jobTitle}, Staunch Technologies</span>
                    </span>
                </div>
            )}
        </div>
    );
}
