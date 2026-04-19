import fuzzySort from 'fuzzysort';
import React, { FC } from 'react';

import { fuzzyMatch } from '../../../common/misc';

export interface HighlightProps {
  search: string;
  text: string;
  blankValue?: String;
}

export const Highlight: FC<HighlightProps> = ({
  search,
  text,
  blankValue,
  ...otherProps
}) => {
  // Match loose here to make sure our highlighting always works
  const result = fuzzyMatch(search, text, {
    splitSpace: true,
    loose: true,
  });

  if (!result) {
    return <span {...otherProps}>{text || blankValue || ''}</span>;
  }

  return (
    <span {...otherProps}>
      {fuzzySort.highlight(
        // @ts-expect-error -- TSCONVERSION
        result,
        // @ts-expect-error -- TSCONVERSION
        (match, i) => (
          <strong
            key={i}
            style={{ fontStyle: 'italic', textDecoration: 'underline' }}
          >
            {match}
          </strong>
        )
      )}
    </span>
  );
};
