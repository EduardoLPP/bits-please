export function hasDirectPublicationApproval(post) {
  const approval = post.publicationApproval;
  const authorized = approval?.explicitUserAuthorization === true
    || (approval?.imageRightsUnverified === true && approval?.affiliateOfferUnverified === true);
  return approval?.mode === 'direct-user-publication'
    && authorized
    && approval.coverImage === post.image
    && approval.bodyImage === post.inlineImage?.image;
}

export function hasDirectNoAffiliatePublicationAuthorization(post) {
  const approval = post.publicationApproval;
  return approval?.mode === 'direct-user-publication'
    && approval?.explicitUserAuthorization === true
    && approval?.allowWithoutAffiliate === true;
}

export function publicationIssues(post) {
  const issues = [];
  const approved = hasDirectPublicationApproval(post);
  const directNoAffiliate = hasDirectNoAffiliatePublicationAuthorization(post);

  if (!directNoAffiliate && (!/^https:\/\/www\.amazon\.com\.br\//.test(post.affiliate || '') || !/[?&]tag=bitsplease-20(?:&|$)/.test(post.affiliate || ''))) {
    issues.push('link de compra Amazon com a tag do portal');
  }
  if (!post.image || !post.imageAlt || !post.imageSource || (!approved && (!post.imageSourceUrl || !post.imageLicense || !post.imageLicenseUrl))) {
    issues.push('capa relacionada com crédito e licença confirmados');
  }
  if (!post.inlineImage?.image || !post.inlineImage?.alt || !post.inlineImage?.credit || (!approved && (!post.inlineImage?.sourceUrl || !post.inlineImage?.license || !post.inlineImage?.licenseUrl))) {
    issues.push('segunda imagem relacionada com crédito e licença confirmados');
  }
  if (!approved && (post.additionalImages || []).some(image => !image?.image || !image?.alt || !image?.credit || !image?.sourceUrl || !image?.license || !image?.licenseUrl)) {
    issues.push('crédito e licença confirmados para todas as imagens adicionais');
  }
  if (!directNoAffiliate && !post.productName) issues.push('nome do produto exato para o botão de compra');
  return issues;
}

export function preparePublicationStatus(post, legacyPostIds = new Set()) {
  if (legacyPostIds.has(post.id)) {
    const { draftNotes, ...legacy } = post;
    return { ...legacy, status: 'published' };
  }

  const issues = publicationIssues(post);
  if (issues.length) {
    return { ...post, status: 'draft', draftNotes: post.draftNotes || `Falta: ${issues.join('; ')}.` };
  }

  if (hasDirectPublicationApproval(post) || hasDirectNoAffiliatePublicationAuthorization(post)) {
    const { draftNotes, ...approved } = post;
    return { ...approved, status: 'published' };
  }

  return { ...post, status: post.status || 'published' };
}
