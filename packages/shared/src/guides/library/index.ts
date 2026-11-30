import type { Guide } from '../schema.ts';
import draftCustomerEmailReplies from './draft-customer-email-replies.ts';
import instantAnswersOnFacebookAndInstagram from './instant-answers-on-facebook-and-instagram.ts';
import makeFlyersMenusAndSigns from './make-flyers-menus-and-signs.ts';
import replyToGoogleReviews from './reply-to-google-reviews.ts';
import sendAMonthlyEmailNewsletter from './send-a-monthly-email-newsletter.ts';
import sendInvoicesAndGetPaidFaster from './send-invoices-and-get-paid-faster.ts';
import snapReceiptsForBookkeeping from './snap-receipts-for-bookkeeping.ts';
import socialPostsFromAPhoto from './social-posts-from-a-photo.ts';
import translateCustomerMessages from './translate-customer-messages.ts';
import understandYourSalesNumbers from './understand-your-sales-numbers.ts';

/** Every published guide. Adding one: write its file, then import it here (see docs/guides-maintenance.md). */
export const GUIDES: Guide[] = [
  draftCustomerEmailReplies,
  instantAnswersOnFacebookAndInstagram,
  makeFlyersMenusAndSigns,
  replyToGoogleReviews,
  sendAMonthlyEmailNewsletter,
  sendInvoicesAndGetPaidFaster,
  snapReceiptsForBookkeeping,
  socialPostsFromAPhoto,
  translateCustomerMessages,
  understandYourSalesNumbers,
];
