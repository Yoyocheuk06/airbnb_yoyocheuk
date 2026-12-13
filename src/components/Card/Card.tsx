import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import superhostMedal from "./superhost-medal.png";
import "./Card.css";

/** Figma `Card` 238:2378 · property `Card type`. */
export type CardVariant =
  | "default"
  | "sleep"
  | "reservation"
  | "reservation-confirmation"
  | "discount"
  | "map";

/** One row of the price table of the Reservation Card (238:2386–238:2394) and of the
    Reservation Confirmation Card (238:2422–238:2432). */
export interface CardPriceRow {
  /** Left label. Figma draws it underlined in both cards. */
  label: string;
  /** Right-aligned amount. */
  amount: string;
  /** Paints the amount with `--color-success`. Only 238:2392 ("-$300") uses it. */
  discount?: boolean;
}

/** The last, heavier row of the price table (238:2390 + 238:2395 · 238:2423 + 238:2424). */
export interface CardTotal {
  label: string;
  amount: string;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Card type */
  variant?: CardVariant;
  /** 238:2500 · 238:2382 · 238:2458 · 238:2469 · 238:2529 */
  title?: string;
  /** Reservation Confirmation only: "Entire cabin" (238:2459). */
  subtitle?: string;
  /** The `#5E5E5E` lines under the title: two in Default (238:2501, 238:2502), one in Sleep
      (238:2381), three in Discount (238:2470–238:2472). */
  details?: string[];
  /** Discount only: the white pill at 16,16 (238:2463 / 238:2464). */
  badge?: string;
  /** The amount of the price line: "$289" (238:2504) · "$440" (238:2401) · "$289" (238:2478, 238:2531). */
  price?: string;
  /** The unit after the amount: "night" (238:2504, 238:2402, 238:2478, 238:2531). */
  priceUnit?: string;
  /** The struck-through price: "$500" (238:2397) in Reservation, "$289" (238:2476) in Discount. */
  originalPrice?: string;
  /** Discount only: "$120 total" after the separator dot (238:2480). */
  totalNote?: string;
  /** Map only: "Apr 17-22" after the separator dot (238:2533). */
  dates?: string;
  /** The number next to the star: "4.91" · "4.99" (238:2406) · "4.66" (238:2451). */
  rating?: string;
  /** "(484)" (238:2484) · "337 reviews" (238:2408) · "(110 reviews)" (238:2452). */
  reviews?: string;
  /** Reservation only: the value under the CHECK-IN caption (238:2411). */
  checkIn?: string;
  /** Reservation only: the value under the CHECKOUT caption (238:2412). */
  checkOut?: string;
  /** Reservation only: the value under the GUESTS caption (238:2410). */
  guests?: string;
  /** Reservation only: "You won’t be charged yet" (238:2385). */
  chargeNote?: string;
  /** Reservation only: the label of the gradient block 238:2418. It is not a button (plan Q-03). */
  reserveLabel?: string;
  /** Reservation and Reservation Confirmation: the underlined price rows. */
  priceRows?: CardPriceRow[];
  /** Reservation and Reservation Confirmation: the row under the last divider. */
  total?: CardTotal;
  /** Reservation Confirmation only: "Price details" (238:2433). */
  priceDetailsTitle?: string;
  /** Reservation Confirmation only: the text before the AirCover wordmark (238:2435). */
  protectedBy?: string;
  /** Reservation Confirmation only: the label after the Superhost medal (238:2457). */
  superhost?: string;
}

/** Figma `heart` asset (238:2496 / 238:2465 / 238:2537): 24×24, `#222222` at 30% alpha under a 2px white
    stroke. No token can express that wash — the imported `shade-02-30` primitive is solid (plan Q-07) — so
    this asset keeps the exact values Figma exports. */
function HeartIcon() {
  return (
    <svg
      className="ds-card__heart"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
        fill="#222222"
        fillOpacity="0.3"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Figma `Group 12` + `clear` asset of the Map Card (238:2539): a 24×24 circle at 30% alpha with a white
    12×12 glyph. Same blocked wash as the heart (plan Q-07), so the source values are kept. */
function ClearIcon() {
  return (
    <svg
      className="ds-card__clear"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="12" fill="#222222" fillOpacity="0.3" />
      <g clipPath="url(#ds-card-clear-clip)">
        <path
          d="M15.5 9.205L14.795 8.5L12 11.295L9.205 8.5L8.5 9.205L11.295 12L8.5 14.795L9.205 15.5L12 12.705L14.795 15.5L15.5 14.795L12.705 12L15.5 9.205Z"
          fill="#FFFFFF"
        />
      </g>
      <defs>
        <clipPath id="ds-card-clear-clip">
          <rect width="12" height="12" fill="#FFFFFF" transform="translate(6 6)" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Figma `Star 1` asset (238:2506 / 238:2405 / 238:2450 / 238:2482 / 238:2535): a 13.9913×13.3556 path that
    Figma insets by 4.19% / 6.28% / 12.34% / 6.28% inside a 16×16 box. Monochrome, so it takes the colour of
    the rating text through `currentColor`. */
function StarIcon() {
  return (
    <svg
      className="ds-card__star"
      width="13.9913"
      height="13.3556"
      viewBox="0 0 13.9913 13.3556"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Figma `ellipses` asset (Group 1 — 238:2509 / 238:2486 / 238:2520): 49×6, one active white dot and four
    inactive `#DDDDDD` dots, drawn over the picture area. */
function CarouselDots() {
  return (
    <svg
      className="ds-card__dots"
      width="49"
      height="6"
      viewBox="0 0 49 6"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="ds-card__dot ds-card__dot--active" cx="3" cy="3" r="3" />
      <circle className="ds-card__dot" cx="14" cy="3" r="3" />
      <circle className="ds-card__dot" cx="25" cy="3" r="3" />
      <circle className="ds-card__dot" cx="36" cy="3" r="3" />
      <circle className="ds-card__dot" cx="47" cy="3" r="2" />
    </svg>
  );
}

/** Figma `Ellipse 16` separator (238:2407 / 238:2479 / 238:2453 / 238:2532): a 2×2 dot that takes the colour
    of the text it separates. */
function SeparatorDot() {
  return (
    <svg
      className="ds-card__separator"
      width="2"
      height="2"
      viewBox="0 0 2 2"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="1" cy="1" r="1" fill="currentColor" />
    </svg>
  );
}

/** Figma `Line 16` of the Reservation Card (238:2398): a 2px strike in the colour of the struck price. */
function StrikeThick() {
  return (
    <svg
      className="ds-card__strike ds-card__strike--thick"
      width="57"
      height="2"
      viewBox="0 0 57 2"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <line y1="1" x2="57" y2="1" strokeWidth="2" stroke="currentColor" />
    </svg>
  );
}

/** Figma `Line 16` of the Discount Card (238:2477): a 1px strike in the colour of the struck price. */
function StrikeThin() {
  return (
    <svg
      className="ds-card__strike ds-card__strike--thin"
      width="37"
      height="1"
      viewBox="0 0 37 1"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <line y1="0.5" x2="37" y2="0.5" stroke="currentColor" />
    </svg>
  );
}

/** Figma AirCover wordmark (238:2436): 67×14, eight paths — `#222222` letters and `#FF385C` letters, so the
    two colours are kept separate instead of flattened. */
function AirCoverLogo() {
  return (
    <svg
      className="ds-card__logo"
      width="67"
      height="14"
      viewBox="0 0 67 14"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g clipPath="url(#ds-card-aircover-clip)">
        <path className="ds-card__logo-ink" d="M25.9054 13.9996C25.2372 14.006 24.5746 13.8793 23.9571 13.6272C23.3735 13.3868 22.8463 13.0304 22.4083 12.5803C21.9653 12.1208 21.6178 11.5801 21.3856 10.9887C21.1355 10.3534 21.0104 9.67697 21.0168 8.99551C21.0103 8.30182 21.1383 7.61331 21.3942 6.96718C21.6351 6.35993 21.9919 5.80396 22.4452 5.32947C22.899 4.85541 23.4472 4.47894 24.0553 4.22365C24.6634 3.96835 25.3184 3.83973 25.9792 3.84583C26.6454 3.83901 27.3055 3.9726 27.9152 4.23767C28.4928 4.4893 29.006 4.86524 29.4173 5.33796C29.8325 5.8152 30.1273 6.38263 30.2778 6.99387L27.8193 7.46698C27.6545 7.08053 27.387 6.74522 27.0449 6.49649C26.7199 6.26139 26.3268 6.1359 25.9239 6.13862C25.5038 6.1316 25.0927 6.25931 24.7524 6.50255C24.402 6.76464 24.1277 7.11317 23.9571 7.51308C23.7552 7.96874 23.6546 8.46183 23.6621 8.95911C23.6525 9.44698 23.7498 9.93113 23.9473 10.3785C24.1205 10.7679 24.398 11.1035 24.75 11.349C25.0939 11.586 25.5044 11.7111 25.9239 11.7068C26.3487 11.7136 26.7659 11.5953 27.1224 11.3671C27.4845 11.1297 27.7618 10.786 27.9152 10.3845L30.3737 10.8576C30.2239 11.4815 29.916 12.0575 29.4788 12.5317C29.0414 13.0057 28.5033 13.3786 27.9029 13.6235C27.2695 13.8802 26.5901 14.0081 25.9054 13.9996Z" />
        <path className="ds-card__logo-ink" d="M35.8418 13.9996C35.1458 14.0066 34.4555 13.8766 33.8119 13.6175C33.2026 13.3727 32.6501 13.0101 32.1878 12.5515C31.7255 12.0929 31.3628 11.5477 31.1215 10.9487C30.8622 10.3037 30.7332 9.6157 30.7416 8.92277C30.7339 8.23399 30.8669 7.55063 31.1327 6.91264C31.3849 6.31181 31.7543 5.76464 32.2203 5.30162C32.6871 4.83977 33.2445 4.47462 33.8591 4.22802C34.512 3.96832 35.2114 3.83841 35.9163 3.84589C36.6111 3.83945 37.3001 3.96939 37.9425 4.22802C38.5509 4.47464 39.1025 4.83787 39.5648 5.29625C40.0271 5.75464 40.3907 6.29889 40.6341 6.89687C40.8936 7.5368 41.023 8.21995 41.0153 8.90821C41.0223 9.60008 40.8894 10.2865 40.6242 10.928C40.3734 11.5324 40.0035 12.0827 39.5354 12.5475C39.0685 13.0094 38.5111 13.3745 37.8966 13.6212C37.2441 13.8791 36.5456 14.0078 35.8418 13.9996ZM35.8791 11.7069C36.3291 11.7129 36.7704 11.5861 37.1454 11.3429C37.5244 11.0936 37.8296 10.7514 38.0306 10.3506C38.2538 9.90674 38.3654 9.41722 38.3559 8.92277C38.3652 8.42832 38.2537 7.93884 38.0306 7.49493C37.8296 7.09409 37.5244 6.75189 37.1454 6.50261C36.7678 6.26501 36.3282 6.13867 35.8791 6.13867C35.4299 6.13867 34.9903 6.26501 34.6127 6.50261C34.2342 6.75205 33.9294 7.09424 33.7287 7.49493C33.5053 7.93875 33.3934 8.42823 33.4022 8.92277C33.3932 9.41732 33.5052 9.90682 33.7287 10.3506C33.9294 10.7513 34.2342 11.0935 34.6127 11.3429C34.9877 11.5861 35.4291 11.7129 35.8791 11.7069Z" />
        <path className="ds-card__logo-ink" d="M44.3094 13.6995L40.6475 4.08582H43.4771L45.6595 11.0047L47.8789 4.08582H50.6161L46.9529 13.6995H44.3094Z" />
        <path className="ds-card__logo-ink" d="M55.2581 13.9997C54.5688 14.007 53.8848 13.8804 53.2456 13.6273C52.6476 13.388 52.1074 13.0285 51.6596 12.5719C51.207 12.1053 50.854 11.5547 50.6212 10.9524C50.3686 10.2985 50.2428 9.60395 50.2503 8.90466C50.2444 8.22049 50.3702 7.54138 50.6212 6.90304C50.8544 6.30578 51.2042 5.75895 51.6509 5.29325C52.0879 4.83896 52.6145 4.47659 53.1986 4.22814C53.8077 3.97015 54.465 3.83999 55.1283 3.84601C55.7988 3.83732 56.4643 3.96108 57.0852 4.20994C57.6593 4.44418 58.1748 4.79808 58.5958 5.24715C59.0255 5.7122 59.3567 6.25654 59.5699 6.84845C59.8059 7.51517 59.9217 8.21713 59.9123 8.92286V9.55974H52.8846C52.9959 10.2795 53.2617 10.8416 53.682 11.246C53.8923 11.4474 54.142 11.605 54.4161 11.7093C54.6901 11.8135 54.9829 11.8622 55.2766 11.8525C55.7025 11.8573 56.122 11.7505 56.4918 11.5432C56.8652 11.3276 57.1749 11.0203 57.3905 10.6515L59.7083 11.3794C59.4916 11.9173 59.1485 12.3973 58.707 12.7805C58.2509 13.1754 57.7223 13.4813 57.1494 13.6819C56.5428 13.8956 55.9026 14.0032 55.2581 13.9997ZM55.1345 5.81124C54.8702 5.80468 54.6072 5.84954 54.3606 5.94324C54.1141 6.03693 53.8889 6.1776 53.698 6.35714C53.3082 6.72107 53.0515 7.21845 52.9279 7.84926H57.2483C57.1494 7.21845 56.9117 6.72107 56.5351 6.35714C56.3504 6.17745 56.1305 6.03642 55.8887 5.94258C55.6469 5.84875 55.3882 5.80406 55.1283 5.81124H55.1345Z" />
        <path className="ds-card__logo-ink" d="M66.5337 4.04794C66.4739 4.03518 66.4141 4.01988 66.3492 4.00967C66.1751 3.97905 66.0035 3.96375 65.8294 3.96375C65.2603 3.96375 64.7666 4.10152 64.3482 4.37197C63.9272 4.64497 63.5945 5.03533 63.3477 5.54561L63.2541 4.09131H60.8633V13.6973H63.4568V8.98488C63.4568 8.1965 63.6491 7.58672 64.0311 7.15553C64.4131 6.72435 64.9641 6.51003 65.6813 6.51003C65.8294 6.51003 65.975 6.52024 66.1153 6.5381C66.2556 6.55596 66.396 6.58912 66.5311 6.6376V4.04794H66.5337Z" />
        <path className="ds-card__logo-brand" d="M4.51015 13.9998C3.89447 14.0058 3.28539 13.8751 2.72849 13.6177C2.18308 13.3624 1.69675 13.0003 1.29944 12.5538C0.882929 12.0854 0.558641 11.5453 0.343036 10.9609C0.109209 10.3251 -0.00685578 9.65337 0.000312894 8.97748C-0.00662831 8.28891 0.112814 7.60473 0.352934 6.95763C0.577224 6.35955 0.912853 5.80752 1.34275 5.32961C1.7551 4.86869 2.26071 4.49688 2.82747 4.2378C3.40089 3.97633 4.02623 3.84252 4.65862 3.84596C5.2648 3.83733 5.86386 3.9748 6.40317 4.24629C6.92005 4.51072 7.36051 4.89877 7.68374 5.3745L7.75798 4.11892H10.1521V13.7269H7.75798L7.68374 12.3257C7.35467 12.8412 6.89408 13.2635 6.34749 13.551C5.78383 13.851 5.15153 14.0055 4.51015 13.9998ZM5.1226 11.707C5.57105 11.7131 6.01091 11.5862 6.38461 11.3431C6.7618 11.0936 7.06558 10.7514 7.26555 10.3507C7.48835 9.90696 7.59991 9.41745 7.59095 8.92289C7.59976 8.42835 7.48821 7.93887 7.26555 7.49504C7.06558 7.09434 6.7618 6.75216 6.38461 6.50271C6.01091 6.25957 5.57105 6.13272 5.1226 6.13877C4.67415 6.13272 4.23429 6.25957 3.86059 6.50271C3.48294 6.75199 3.17873 7.0942 2.97842 7.49504C2.75613 7.93896 2.645 8.42844 2.65425 8.92289C2.64486 9.41735 2.756 9.90687 2.97842 10.3507C3.17873 10.7516 3.48294 11.0938 3.86059 11.3431C4.23429 11.5862 4.67415 11.7131 5.1226 11.707Z" />
        <path className="ds-card__logo-brand" d="M14.1448 1.45388C14.1503 1.71808 14.0822 1.97879 13.9476 2.2082C13.8178 2.42616 13.6302 2.60604 13.4045 2.72893C13.1724 2.8542 12.9114 2.91992 12.6461 2.91992C12.3808 2.91992 12.1198 2.8542 11.8877 2.72893C11.662 2.60604 11.4744 2.42616 11.3447 2.2082C11.2116 1.98045 11.1439 1.722 11.1487 1.45996C11.1439 1.19793 11.2116 0.939471 11.3447 0.711723C11.4741 0.493876 11.6618 0.314332 11.8877 0.192213C12.1196 0.0661672 12.3806 0 12.6461 0C12.9116 0 13.1727 0.0661672 13.4045 0.192213C13.6304 0.314332 13.8181 0.493876 13.9476 0.711723C14.08 0.937567 14.1481 1.19379 14.1448 1.45388ZM11.3359 13.6995V4.06359H13.9576V13.6995H11.3359Z" />
        <path className="ds-card__logo-brand" d="M20.8276 4.0477C20.7679 4.03494 20.7081 4.01963 20.6431 4.00943C20.469 3.97881 20.2975 3.9635 20.1234 3.9635C19.5543 3.9635 19.0605 4.10128 18.6421 4.37172C18.2211 4.64472 17.8885 5.03508 17.6416 5.54536L17.548 4.09107H15.1572V13.6971H17.7507V8.98464C17.7507 8.19626 17.9431 7.58647 18.3251 7.15529C18.7071 6.7241 19.258 6.50979 19.9753 6.50979C20.1234 6.50979 20.2689 6.51999 20.4092 6.53785C20.5496 6.55571 20.6899 6.58888 20.825 6.63736V4.0477H20.8276Z" />
      </g>
      <defs>
        <clipPath id="ds-card-aircover-clip">
          <rect width="67" height="14" fill="#FFFFFF" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** The 16×16 box Figma measures the star in (238:2506 and its equivalents). */
function StarBox() {
  return (
    <span className="ds-card__star-box">
      <StarIcon />
    </span>
  );
}

/** The price line: a semibold amount and a regular unit, on one baseline. */
function Price({ amount, unit }: { amount?: string; unit?: string }) {
  if (!amount && !unit) return null;
  return (
    <span className="ds-card__price">
      {amount ? <span className="ds-card__price-amount">{amount}</span> : null}
      {unit ? <span className="ds-card__price-unit">{unit}</span> : null}
    </span>
  );
}

/** A price Figma strikes through: the text plus the `Line 16` asset in the same colour. */
function StruckPrice({ value, thick }: { value: string; thick?: boolean }) {
  return (
    <span className="ds-card__original">
      {value}
      {thick ? <StrikeThick /> : <StrikeThin />}
    </span>
  );
}

/** One cell of the Reservation Card's field box: a fixed 10pt caption over a 14pt value. */
function FieldCell({ caption, value, wide }: { caption: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "ds-card__field ds-card__field--wide" : "ds-card__field"}>
      <span className="ds-card__field-caption">{caption}</span>
      <span className="ds-card__field-value">{value}</span>
    </div>
  );
}

/** The underlined price rows shared by the Reservation and Reservation Confirmation cards. */
function PriceRows({ rows }: { rows: CardPriceRow[] }) {
  return (
    <div className="ds-card__rows">
      {rows.map((row, index) => (
        <div className="ds-card__row" key={`${row.label}-${index}`}>
          <span className="ds-card__row-label">{row.label}</span>
          <span
            className={
              row.discount ? "ds-card__row-amount ds-card__row-amount--discount" : "ds-card__row-amount"
            }
          >
            {row.amount}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * A presentational listing card: Figma `Card` 238:2378, six `Card type` variants, no interaction (plan Q-03).
 * Every prop is optional and an omitted prop renders no element, so the component carries no invented copy.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    variant = "default",
    title,
    subtitle,
    details,
    badge,
    price,
    priceUnit,
    originalPrice,
    totalNote,
    dates,
    rating,
    reviews,
    checkIn,
    checkOut,
    guests,
    chargeNote,
    reserveLabel,
    priceRows,
    total,
    priceDetailsTitle,
    protectedBy,
    superhost,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-card", `ds-card--${variant}`, className].filter(Boolean).join(" ");
  const hasPrice = Boolean(price || priceUnit);

  const ratingBlock =
    rating || reviews ? (
      <div className="ds-card__rating">
        {rating ? <StarBox /> : null}
        {rating ? <span className="ds-card__rating-value">{rating}</span> : null}
        {variant === "discount" && reviews ? <span className="ds-card__reviews">{reviews}</span> : null}
      </div>
    ) : null;

  const infoLines =
    title || details?.length ? (
      <div className="ds-card__lines">
        {title ? <span className="ds-card__title">{title}</span> : null}
        {details?.map((line, index) => (
          <span className="ds-card__detail" key={`${line}-${index}`}>
            {line}
          </span>
        ))}
      </div>
    ) : null;

  let body: ReactNode = null;

  if (variant === "sleep") {
    // 238:2379 — picture area, a 16pt title and one detail line. No heart, no star, no dots.
    body = (
      <>
        <div className="ds-card__image" />
        {infoLines ? <div className="ds-card__info">{infoLines}</div> : null}
      </>
    );
  } else if (variant === "map") {
    // 238:2517 — picture area, white bottom panel, clear button, heart, dots, title, price + dates, rating.
    body = (
      <>
        <div className="ds-card__image" />
        <CarouselDots />
        <div className="ds-card__map-panel" />
        {title || hasPrice || dates ? (
          <div className="ds-card__info">
            {title ? <span className="ds-card__title">{title}</span> : null}
            {hasPrice || dates ? (
              <div className="ds-card__price-row">
                <Price amount={price} unit={priceUnit} />
                {dates ? <SeparatorDot /> : null}
                {dates ? <span className="ds-card__meta-text">{dates}</span> : null}
              </div>
            ) : null}
          </div>
        ) : null}
        {rating ? (
          <div className="ds-card__rating">
            <StarBox />
            <span className="ds-card__rating-value">{rating}</span>
          </div>
        ) : null}
        <HeartIcon />
        <ClearIcon />
      </>
    );
  } else if (variant === "discount") {
    // 238:2461 — badge, heart, four text lines, struck price + price + total note, rating + reviews, dots.
    body = (
      <>
        <div className="ds-card__image" />
        {badge ? <div className="ds-card__badge">{badge}</div> : null}
        <HeartIcon />
        {infoLines || originalPrice || hasPrice || totalNote ? (
          <div className="ds-card__info">
            {infoLines}
            {originalPrice || hasPrice || totalNote ? (
              <div className="ds-card__price-row">
                {originalPrice ? <StruckPrice value={originalPrice} /> : null}
                <Price amount={price} unit={priceUnit} />
                {totalNote ? <SeparatorDot /> : null}
                {totalNote ? <span className="ds-card__meta-text">{totalNote}</span> : null}
              </div>
            ) : null}
          </div>
        ) : null}
        {ratingBlock}
        <CarouselDots />
      </>
    );
  } else if (variant === "reservation") {
    // 238:2383 — white panel, price head, rating, field box, gradient block, note, rows, divider, total.
    body = (
      <>
        <div className="ds-card__panel" />
        <div className="ds-card__price-head">
          {originalPrice ? <StruckPrice value={originalPrice} thick /> : null}
          <Price amount={price} unit={priceUnit} />
        </div>
        {rating || reviews ? (
          <div className="ds-card__rating">
            {rating ? <StarBox /> : null}
            {rating ? <span className="ds-card__rating-value">{rating}</span> : null}
            {reviews ? <SeparatorDot /> : null}
            {reviews ? <span className="ds-card__reviews">{reviews}</span> : null}
          </div>
        ) : null}
        {checkIn || checkOut || guests ? (
          <div className="ds-card__fields">
            {checkIn ? <FieldCell caption="CHECK-IN" value={checkIn} /> : null}
            {checkOut ? <FieldCell caption="CHECKOUT" value={checkOut} /> : null}
            {guests ? <FieldCell caption="GUESTS" value={guests} wide /> : null}
          </div>
        ) : null}
        {reserveLabel ? (
          <div className="ds-card__reserve">
            <span className="ds-card__reserve-label">{reserveLabel}</span>
          </div>
        ) : null}
        {chargeNote ? <p className="ds-card__note">{chargeNote}</p> : null}
        {priceRows?.length ? <PriceRows rows={priceRows} /> : null}
        {total ? (
          <>
            <div className="ds-card__divider" />
            <div className="ds-card__total">
              <span className="ds-card__total-label">{total.label}</span>
              <span className="ds-card__total-amount">{total.amount}</span>
            </div>
          </>
        ) : null}
      </>
    );
  } else if (variant === "reservation-confirmation") {
    // 238:2420 — white panel, thumbnail, subtitle + title, rating row with the medal, dividers, rows, total.
    body = (
      <>
        <div className="ds-card__panel" />
        <div className="ds-card__thumbnail" />
        {subtitle ? <span className="ds-card__subtitle">{subtitle}</span> : null}
        {title ? <span className="ds-card__title">{title}</span> : null}
        {rating || reviews || superhost ? (
          <div className="ds-card__rating">
            {rating || reviews ? (
              <div className="ds-card__rating-group">
                {rating ? <StarBox /> : null}
                {rating ? <span className="ds-card__rating-value">{rating}</span> : null}
                {reviews ? <span className="ds-card__reviews">{reviews}</span> : null}
              </div>
            ) : null}
            {superhost ? <SeparatorDot /> : null}
            {superhost ? (
              <div className="ds-card__superhost">
                <span className="ds-card__medal-box">
                  <img className="ds-card__medal" src={superhostMedal} alt="" />
                </span>
                <span className="ds-card__superhost-label">{superhost}</span>
              </div>
            ) : null}
          </div>
        ) : null}
        <div className="ds-card__divider" />
        {protectedBy ? (
          <div className="ds-card__protected">
            <span className="ds-card__protected-text">{protectedBy}</span>
            <AirCoverLogo />
          </div>
        ) : null}
        <div className="ds-card__divider ds-card__divider--second" />
        {priceDetailsTitle ? <span className="ds-card__details-title">{priceDetailsTitle}</span> : null}
        {priceRows?.length ? <PriceRows rows={priceRows} /> : null}
        {total ? (
          <>
            <div className="ds-card__divider ds-card__divider--third" />
            <div className="ds-card__total">
              <span className="ds-card__total-label">{total.label}</span>
              <span className="ds-card__total-amount">{total.amount}</span>
            </div>
          </>
        ) : null}
      </>
    );
  } else {
    // 238:2494 — picture area, heart, title + two details, price, rating, dots.
    body = (
      <>
        <div className="ds-card__image" />
        <HeartIcon />
        {infoLines || hasPrice ? (
          <div className="ds-card__info">
            {infoLines}
            {hasPrice ? <Price amount={price} unit={priceUnit} /> : null}
          </div>
        ) : null}
        {ratingBlock}
        <CarouselDots />
      </>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {body}
    </div>
  );
});
