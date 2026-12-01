import { removeAffiliateCallout } from './affiliateCatalog.js';

export const reviewedPublicationIds = new Set([
  'silksong-cherry-time-horario-sea-of-sorrow-20261127',
  'rayman-legends-retold-historia-ptbr-20261203',
  'space-marine-2-decimation-update-patch-16-20261129',
  'pokemon-go-daydream-destinations-temporada-dezembro-20261129',
  'nioh-3-bloody-insurrection-complete-edition-20261129',
  'runescape-jagex-account-breach-security-20261130',
  'ratatan-200k-update-130-20261130',
  'diablo-iv-season-16-guide-20261130',
  'xenoblade-3-switch2-edition-whats-new-20261130',
  'monster-hunter-wilds-switch2-launch-guide-20261130',
  'thief-dark-project-remastered-release-guide-20261130',
]);

const commerceFields = [
  'affiliate',
  'affiliateLinkType',
  'affiliateResearch',
  'productName',
  'productPitch',
  'productImage',
  'relatedOffers',
];

export function applyReviewedPublicationApprovals(posts) {
  return posts.map(post => {
    if (!reviewedPublicationIds.has(post.id)) return post;

    const reviewed = {
      ...post,
      body: removeAffiliateCallout(post.body),
      sources: (post.sources || []).filter(source => !/Amazon(?: Brasil|\.com\.br)/i.test(source.label || '')),
      status: 'published',
      public: true,
      date: '1 dez 2026',
      publishedAt: '2026-12-01',
      updatedAt: '2026-12-01',
      publicationApproval: {
        mode: 'direct-user-publication',
        explicitUserAuthorization: true,
        allowWithoutAffiliate: true,
        authorizationDate: '2026-12-01',
        authorizationBasis: 'Revisão editorial e publicação autorizadas pelo usuário em 1º de dezembro de 2026.',
      },
    };

    for (const field of commerceFields) delete reviewed[field];
    delete reviewed.draftNotes;
    return reviewed;
  });
}
