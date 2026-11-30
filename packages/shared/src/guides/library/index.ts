import type { Guide } from '../schema.ts';
import draftCustomerEmailReplies from './draft-customer-email-replies.ts';
import draftLettersAndAgreementsToCheck from './draft-letters-and-agreements-to-check.ts';
import getSpreadsheetHelp from './get-spreadsheet-help.ts';
import instantAnswersOnFacebookAndInstagram from './instant-answers-on-facebook-and-instagram.ts';
import keepASimpleCustomerList from './keep-a-simple-customer-list.ts';
import keepYourGoogleListingFresh from './keep-your-google-listing-fresh.ts';
import learnANewBusinessSkill from './learn-a-new-business-skill.ts';
import makeFlyersMenusAndSigns from './make-flyers-menus-and-signs.ts';
import makeTheStaffRotaOnYourPhone from './make-the-staff-rota-on-your-phone.ts';
import planYourWeekWithAnAssistant from './plan-your-week-with-an-assistant.ts';
import replyToGoogleReviews from './reply-to-google-reviews.ts';
import sendAMonthlyEmailNewsletter from './send-a-monthly-email-newsletter.ts';
import sendInvoicesAndGetPaidFaster from './send-invoices-and-get-paid-faster.ts';
import setSafeAiRulesForYourTeam from './set-safe-ai-rules-for-your-team.ts';
import snapReceiptsForBookkeeping from './snap-receipts-for-bookkeeping.ts';
import socialPostsFromAPhoto from './social-posts-from-a-photo.ts';
import takeBookingsOnline from './take-bookings-online.ts';
import translateCustomerMessages from './translate-customer-messages.ts';
import turnCallsAndMeetingsIntoNotes from './turn-calls-and-meetings-into-notes.ts';
import understandOfficialLettersAndForms from './understand-official-letters-and-forms.ts';
import understandYourSalesNumbers from './understand-your-sales-numbers.ts';
import writeAJobAdAndInterviewQuestions from './write-a-job-ad-and-interview-questions.ts';
import writeAStaffHandbook from './write-a-staff-handbook.ts';
import writeChecklistsAndHowToGuides from './write-checklists-and-how-to-guides.ts';
import writeYourWebsiteText from './write-your-website-text.ts';

/** Every published guide. Adding one: write its file, then import it here (see docs/guides-maintenance.md). */
export const GUIDES: Guide[] = [
  draftCustomerEmailReplies,
  draftLettersAndAgreementsToCheck,
  getSpreadsheetHelp,
  instantAnswersOnFacebookAndInstagram,
  keepASimpleCustomerList,
  keepYourGoogleListingFresh,
  learnANewBusinessSkill,
  makeFlyersMenusAndSigns,
  makeTheStaffRotaOnYourPhone,
  planYourWeekWithAnAssistant,
  replyToGoogleReviews,
  sendAMonthlyEmailNewsletter,
  sendInvoicesAndGetPaidFaster,
  setSafeAiRulesForYourTeam,
  snapReceiptsForBookkeeping,
  socialPostsFromAPhoto,
  takeBookingsOnline,
  translateCustomerMessages,
  turnCallsAndMeetingsIntoNotes,
  understandOfficialLettersAndForms,
  understandYourSalesNumbers,
  writeAJobAdAndInterviewQuestions,
  writeAStaffHandbook,
  writeChecklistsAndHowToGuides,
  writeYourWebsiteText,
];
