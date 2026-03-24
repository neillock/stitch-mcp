function structureUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    const params = {};
    u.searchParams.forEach((value, key) => {
      params[key] = value;
    });

    return {
      full: url,
      hostname: u.hostname,
      pathname: u.pathname,
      search: u.search,
      params,
    };
  } catch {
    return null;
  }
}

const testUrl = 'https://contribution.usercontent.google.com/get_code?project=123&screen=456&token=abc';
console.log('Testing URL:', testUrl);

const structured = structureUrl(testUrl);
console.log('Structured Result:', JSON.stringify(structured, null, 2));

if (structured && typeof structured === 'object') {
  if (structured.hostname === 'contribution.usercontent.google.com') {
    console.log('✅ Hostname correctly parsed.');
  } else {
    console.error('❌ Hostname incorrect:', structured.hostname);
  }

  if (structured.params.project === '123' && structured.params.screen === '456') {
    console.log('✅ Parameters correctly parsed.');
  } else {
    console.error('❌ Parameters incorrect:', structured.params);
  }
} else {
  console.error('❌ Failed to structure URL.');
}
