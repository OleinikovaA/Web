const priceFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 0
});

const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  dateStyle: 'long',
  timeZone: 'UTC'
});

const pluralRules = new Intl.PluralRules('uk-UA');

export function formatPrice(price) {
  return priceFormatter.format(price);
}

export function formatDate(isoDate) {
  return dateFormatter.format(new Date(isoDate));
}

export function pluralize(count, forms) {
  const category = pluralRules.select(count);
  return forms[category] ?? forms.other;
}

export function buildDetailsUrl(id) {
  const url = new URL('./details.html', window.location.href);
  url.searchParams.set('id', id);
  return `${url.pathname}${url.search}`;
}