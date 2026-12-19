const { validateApplication, validateCredentials } = require('../src/utils/validators');

const valid = { company: 'Stripe', jobUrl: 'https://stripe.com/jobs/1', mode: 'off_campus' };

describe('validateApplication', () => {
  test('accepts a minimal valid body and derives the domain', () => {
    const { errors, value } = validateApplication(valid);
    expect(errors).toEqual([]);
    expect(value.companyDomain).toBe('stripe.com');
  });

  test('drops unknown fields such as user (mass assignment)', () => {
    const { value } = validateApplication({ ...valid, user: 'someone-else', isAdmin: true });
    expect(value.user).toBeUndefined();
    expect(value.isAdmin).toBeUndefined();
  });

  test('manual domain wins over the derived one', () => {
    const { value } = validateApplication({
      ...valid, jobUrl: 'https://www.linkedin.com/jobs/view/1', companyDomain: 'https://www.stripe.com/x',
    });
    expect(value.companyDomain).toBe('stripe.com');
  });

  test('rejects dangerous links, bad enums and non-string values', () => {
    expect(validateApplication({ ...valid, jobUrl: 'javascript:alert(1)' }).errors.length).toBe(1);
    expect(validateApplication({ ...valid, stage: 'banana' }).errors.length).toBe(1);
    expect(validateApplication({ ...valid, mode: { $ne: 'x' } }).errors.length).toBe(1);
    expect(validateApplication({ ...valid, company: { $gt: '' } }).errors.length).toBe(1);
    expect(validateApplication({ ...valid, companyDomain: 'not a domain' }).errors.length).toBe(1);
  });

  test('partial mode only validates fields that are present', () => {
    expect(validateApplication({ stage: 'tr2' }, { partial: true })).toEqual({
      errors: [], value: { stage: 'tr2' },
    });
  });
});

describe('validateCredentials', () => {
  test('rejects operator objects', () => {
    expect(validateCredentials({ email: { $ne: null }, password: 'x' }).errors.length).toBe(1);
  });

  test('enforces strength only on register', () => {
    expect(validateCredentials({ email: 'a@b.co', password: 'short' }, { checkStrength: true }).errors.length).toBe(1);
    expect(validateCredentials({ email: 'a@b.co', password: 'short' }).errors).toEqual([]);
  });
});
