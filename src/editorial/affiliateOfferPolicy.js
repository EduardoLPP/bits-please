export function shouldShowAffiliateOffer(post) {
  if (!post?.affiliate || !String(post.productName || '').trim() || !String(post.productPitch || '').trim()) return false;
  if (post.affiliateEditoriallyRelevant === false) return false;
  return post.affiliateEditoriallyRelevant === true;
}
