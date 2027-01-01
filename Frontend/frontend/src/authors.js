// Who is credited on guides and blog posts.
//  - The articles are written by the NeuroStore Software Development Team (TEAM).
//  - REVIEWER is the named person who checks them for accuracy. Set reviewConfirmed to true ONLY once
//    he has really read the content; until then no "Reviewed by" line, page or schema is published.
export const TEAM = { name: 'NeuroStore Software Development Team' };

export const REVIEWER = {
    slug: 'murugadasan-d',
    name: 'Murugadasan D',
    jobTitle: 'Chief Technology Officer',
    credentials: ['20 years of professional experience', 'Experience with Microsoft, Acronis and antivirus licences', 'Chief Technology Officer, Staunch Technologies Pvt Ltd'],
    linkedin: 'https://www.linkedin.com/in/murugadasan-d/',
    bio: 'Murugadasan D is the Chief Technology Officer of Staunch Technologies Pvt Ltd, the company behind NeuroStore, with 20 years of professional experience, including work with Microsoft, Acronis and antivirus licences. He reviews NeuroStore\'s licensing guides and articles for technical accuracy.',
    reviewConfirmed: true,
};

// The reviewer, only when the review has been confirmed.
export const LIVE_REVIEWER = REVIEWER.reviewConfirmed ? REVIEWER : null;
export const getAuthor = (slug) => (LIVE_REVIEWER && LIVE_REVIEWER.slug === slug ? LIVE_REVIEWER : null);
