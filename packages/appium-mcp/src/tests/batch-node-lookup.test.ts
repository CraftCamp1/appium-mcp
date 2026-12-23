import {expect, test} from '@jest/globals';

import {createBatchNodeLookup, findDOMNodeByPath, xmlToDOM} from '../locators/source-parsing.js';

test('batch paths count only elements and keep siblings scoped to their parent', () => {
  const doc = xmlToDOM('<root>text<a><x/><!-- skip --><y/></a><b><z/></b></root>');
  const lookup = createBatchNodeLookup();
  for (const path of ['0.1', '1.0', '0.0', '0.1', '']) {
    expect(lookup(path, doc)).toBe(findDOMNodeByPath(path, doc));
  }
});
