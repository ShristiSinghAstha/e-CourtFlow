const validateCase = (req, res, next) => {
  const { caseNumber, title, parties } = req.body || {};
  const errors = [];

  if (!caseNumber || !String(caseNumber).trim()) {
    errors.push({ message: 'Case number is required' });
  }

  if (!title || !String(title).trim()) {
    errors.push({ message: 'Title is required' });
  }

  if (!parties?.petitioner || !String(parties.petitioner).trim()) {
    errors.push({ message: 'Petitioner is required' });
  }

  if (!parties?.respondent || !String(parties.respondent).trim()) {
    errors.push({ message: 'Respondent is required' });
  }

  if (errors.length) {
    return res.status(400).json({ errors });
  }

  next();
};

module.exports = { validateCase };