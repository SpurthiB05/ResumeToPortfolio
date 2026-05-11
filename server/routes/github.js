const router = require('express').Router();
const https = require('https');

const githubGet = (url, token) => new Promise((resolve, reject) => {
  const opts = {
    hostname: 'api.github.com',
    path: url,
    headers: {
      'User-Agent': 'Portfolio-Pro/2.0',
      'Accept': 'application/vnd.github.v3+json',
      ...(token ? { 'Authorization': `token ${token}` } : {})
    }
  };
  https.get(opts, res => {
    let data = '';
    res.on('data', c => data += c);
    res.on('end', () => {
      try { resolve({ status: res.statusCode, body: JSON.parse(data) }); }
      catch (e) { reject(e); }
    });
  }).on('error', reject).setTimeout(10000, function() { this.destroy(); reject(new Error('Timeout')); });
});

router.get('/repos/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const result = await githubGet(
      `/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=24&type=owner`,
      process.env.GITHUB_TOKEN
    );

    if (result.status === 404) return res.status(404).json({ success: false, message: `User "${username}" not found` });
    if (result.status === 403) return res.status(403).json({ success: false, message: 'GitHub rate limit. Add GITHUB_TOKEN to .env' });

    const repos = result.body
      .filter(r => !r.fork && !r.private)
      .map(r => ({
        id: r.id, name: r.name, description: r.description,
        html_url: r.html_url, homepage: r.homepage,
        language: r.language, stargazers_count: r.stargazers_count,
        forks_count: r.forks_count, topics: r.topics || [],
        updated_at: r.updated_at
      }));

    res.json({ success: true, repos, count: repos.length });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to fetch GitHub repos' });
  }
});

module.exports = router;
