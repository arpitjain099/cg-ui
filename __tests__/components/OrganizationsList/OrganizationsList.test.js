import { describe, expect, it } from '@jest/globals';
import { OrganizationsList } from '@/components/OrganizationsList/OrganizationsList';

const orgs = [
  { guid: 'org-3', name: 'Gamma Org' },
  { guid: 'org-1', name: 'Alpha Org' },
  { guid: 'org-4', name: 'Delta Org' },
  { guid: 'org-2', name: 'Beta Org' },
  { guid: 'org-5', name: 'Epsilon Org' },
];

const makeMetricMap = (metricValue) => {
  return orgs.reduce((acc, org) => {
    acc[org.guid] = metricValue;
    return acc;
  }, {});
};

describe('OrganizationsList', () => {
  it('renders one card row with all organizations sorted', () => {
    const rendered = OrganizationsList({
      orgs,
      userCounts: makeMetricMap(1),
      appCounts: makeMetricMap(2),
      memoryAllocated: makeMetricMap(1024),
      memoryCurrentUsage: makeMetricMap(512),
      spaceCounts: makeMetricMap(3),
      roles: makeMetricMap([]),
    });

    const cardRow = rendered.props.children;
    const cards = cardRow.props.children;

    expect(cardRow.type.name).toEqual('CardRow');
    expect(cards).toHaveLength(orgs.length);
    expect(cards.map((card) => card.props.org.name)).toEqual([
      'Alpha Org',
      'Beta Org',
      'Delta Org',
      'Epsilon Org',
      'Gamma Org',
    ]);
  });
});
