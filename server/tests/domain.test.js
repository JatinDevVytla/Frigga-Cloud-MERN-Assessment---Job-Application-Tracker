const {
  parseHttpUrl, normalizeDomain, deriveCompanyDomain, isJobBoardHost,
} = require('../src/utils/domain');

describe('parseHttpUrl', () => {
  test('accepts http and https', () => {
    expect(parseHttpUrl('https://stripe.com/jobs/1')).not.toBeNull();
    expect(parseHttpUrl('http://example.com')).not.toBeNull();
  });

  test.each(['javascript:alert(1)', 'data:text/html,<b>x</b>', 'file:///etc/passwd', 'ftp://x.com', 'not a url', '', null, {}])(
    'rejects %p',
    (input) => expect(parseHttpUrl(input)).toBeNull()
  );

  test('rejects links longer than 2048 characters', () => {
    expect(parseHttpUrl(`https://example.com/${'a'.repeat(2100)}`)).toBeNull();
  });
});

describe('normalizeDomain', () => {
  test('accepts bare domains and full links', () => {
    expect(normalizeDomain('Stripe.com')).toBe('stripe.com');
    expect(normalizeDomain('https://www.stripe.com/careers')).toBe('stripe.com');
  });

  test.each(['stripe', 'localhost', '127.0.0.1', 'bad domain.com', '', '   ', 5, null])(
    'rejects %p',
    (input) => expect(normalizeDomain(input)).toBeNull()
  );
});

describe('deriveCompanyDomain', () => {
  test('uses the host of a company careers link', () => {
    expect(deriveCompanyDomain('https://www.stripe.com/jobs/123')).toBe('stripe.com');
    expect(deriveCompanyDomain('https://careers.google.com/jobs/1')).toBe('google.com');
  });

  test('returns empty for job boards so the wrong logo is not shown', () => {
    expect(deriveCompanyDomain('https://www.linkedin.com/jobs/view/123')).toBe('');
    expect(deriveCompanyDomain('https://jobs.lever.co/stripe/abc')).toBe('');
    expect(deriveCompanyDomain('https://boards.greenhouse.io/acme/jobs/1')).toBe('');
  });

  test('returns empty for IP addresses and invalid input', () => {
    expect(deriveCompanyDomain('http://192.168.0.1/admin')).toBe('');
    expect(deriveCompanyDomain('nonsense')).toBe('');
  });
});

describe('isJobBoardHost', () => {
  test('matches subdomains but not look-alike hosts', () => {
    expect(isJobBoardHost('in.linkedin.com')).toBe(true);
    expect(isJobBoardHost('notlinkedin.com')).toBe(false);
  });
});
