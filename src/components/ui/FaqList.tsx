'use client';

import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {faqs} from '@/data/faqs';

export function FaqList() {
  return (
    <CollapsibleGroup type="multiple" hasDividers density="spacious">
      {faqs.map(({question, answer}) => (
        <Collapsible key={question} value={question} trigger={question}>
          <p className="muted">{answer}</p>
        </Collapsible>
      ))}
    </CollapsibleGroup>
  );
}
