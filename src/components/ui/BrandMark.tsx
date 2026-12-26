/** The logo's shield, with the controller cut out of it. */
export function BrandMark({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 592 786" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M296 0 499 57V68C499 88 555 117 592 127V425C592 590 470 718 296 786 122 718 0 590 0 425V127C37 117 93 88 93 68V57ZM231 268H376C395 250 405 245 424 245 462 245 478 280 484 307 493 361 501 422 501 469 501 500 484 515 451 515 419 515 397 482 376 427H214C195 482 170 515 141 515 108 515 92 500 92 469 92 422 100 361 110 307 115 280 133 245 172 245 197 245 214 251 231 268Z"
      />
    </svg>
  );
}
