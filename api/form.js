// Takes the website's three forms and files each one in its own Google Form in the owner's account:
//   shipping    the shop's "Where should we ship it?" form
//   membership  the "Ask Stavros" form on /memberships/
//   quiz        the last step of /quiz/
// Each Google Form emails its owner and fills a tab of the "Omorfia website forms" spreadsheet.
// They have to stay published: what people send is not kept anywhere else.
const FORMS = {
  shipping: {
    id: '1FAIpQLSdrIuq8BnlgT681oNqcGoha-qMAYj4FJEuXOgR35T17Rn9j2A',
    required: ['Name', 'Street', 'City', 'State', 'ZIP', 'Email'],
    answers: f => ({
      408988905: f.Name,
      568191518: f.Email,
      1839143331: f['First item'],
      // one block, ready to copy onto a label (a ZIP in its own column would lose its leading zero)
      393559802: [f.Name, [f.Street, f.Apt].filter(Boolean).join(', '), `${f.City}, ${f.State} ${f.ZIP}`].join('\n'),
    }),
  },
  membership: {
    id: '1FAIpQLSfUJDGnXxmHfDGir6FEBDaRphHDB1m9QECJs2l0FlxzrRHCCg',
    required: ['Full Name', 'Phone', 'Email', 'Membership Type'],
    answers: f => ({
      1973792424: f['Full Name'],
      1485946569: f.Phone,
      91959977: f.Email,
      11693133: f['Membership Type'],
    }),
  },
  quiz: {
    id: '1FAIpQLSfyt0kWiSxYbXLqQr2ROcXYzwNaJRQvDLsntRmEyZIkCjWxPg',
    required: ['First name', 'Phone'],
    answers: f => ({
      1325499878: f['First name'],
      1056296531: f.Phone,
      317787772: f.Email,
      630433902: f['Recommended service'],
      1596077636: f['Recommended membership'],
      1215327379: f['First service'],
      1159991091: f.Goal,
      378672078: f['How often'],
    }),
  },
};

module.exports = async (req, res) => {
  const done = () => res.status(200).json({ok: true});
  const fail = (code, message) => res.status(code).json({ok: false, message});

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(405, 'Use the forms on the site.');
  }

  let sent;
  try { sent = req.body; } catch { /* not JSON */ }
  const fields = {};
  for (const [name, value] of Object.entries(sent || {})) {
    if (typeof value === 'string') fields[name] = value.replace(/\s+/g, ' ').trim().slice(0, 300);
  }

  const form = Object.hasOwn(FORMS, fields.form) && FORMS[fields.form];
  if (!form) return fail(400, 'Unknown form.');
  const missing = form.required.filter(name => !fields[name]);
  if (missing.length) return fail(400, `Missing: ${missing.join(', ')}.`);
  if (fields._honey) return done();  // a box only bots fill in

  const body = new URLSearchParams();
  for (const [question, answer] of Object.entries(form.answers(fields))) {
    if (answer) body.set(`entry.${question}`, answer);
  }

  try {
    const reply = await fetch(`https://docs.google.com/forms/d/e/${form.id}/formResponse?hl=en`,
      {method: 'POST', body, signal: AbortSignal.timeout(12000)});
    const page = await reply.text();
    // Google shows this page only once the answers are saved. A closed or changed form gives another one.
    if (reply.ok && /usp=form_confirm|response has been recorded/i.test(page)) return done();
    console.error(`${fields.form}: Google Form did not save it:`, reply.status, new URL(reply.url).pathname);
  } catch (e) {
    console.error(`${fields.form}: Google Form could not be reached:`, e.name);
  }
  return fail(502, 'It could not be saved.');
};
