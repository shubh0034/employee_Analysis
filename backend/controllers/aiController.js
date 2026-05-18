const axios = require('axios');

const createPrompt = (employee, employees) => {
  const employeeSummary = employee
    ? `Employee data:
- Name: ${employee.name}
- Email: ${employee.email}
- Department: ${employee.department}
- Skills: ${employee.skills.join(', ')}
- Performance Score: ${employee.performanceScore}
- Experience: ${employee.experience} years
`
    : 'Employee data not provided.';

  const teamSummary = employees && employees.length
    ? `Current employee pool: ${employees.map((item) => `${item.name}(${item.department}, score ${item.performanceScore})`).join('; ')}.`
    : 'No additional employee details available.';

  return `You are an AI assistant for HR analytics.
${employeeSummary}
${teamSummary}

Provide a clear JSON response with:
1. promotionRecommendation
2. trainingSuggestions
3. rankingRationale
4. performanceFeedback

Use short paragraphs for each field and avoid any explanations outside the JSON object.`;
};

exports.recommendAI = async (req, res, next) => {
  try {
    const { employee, employees } = req.body;

    if (!employee) {
      return res.status(400).json({ message: 'Employee details are required to generate AI recommendations.' });
    }

    const aiUrl = process.env.OPENAI_API_URL || 'https://api.openai.com/v1/chat/completions';
    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

    if (!apiKey) {
      return res.json({
        promotionRecommendation: employee.performanceScore >= 85 ? 'Recommend promotion planning and mentoring opportunities.' : 'Monitor performance and support targeted training before promotion.',
        trainingSuggestions: employee.skills.length < 3 ? 'Consider skill-building courses in core technical areas.' : 'Provide leadership and soft-skill workshops.',
        rankingRationale: `Ranked based on a performance score of ${employee.performanceScore} and ${employee.experience} years of experience.`, 
        performanceFeedback: employee.performanceScore >= 75 ? 'Strong performer with room for upskilling in high-value skills.' : 'Needs focused coaching and clearer performance goals.'
      });
    }

    const prompt = createPrompt(employee, employees || []);
    const response = await axios.post(
      aiUrl,
      {
        model,
        messages: [
          { role: 'system', content: 'You are a helpful HR analytics assistant.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.6,
        max_tokens: 350
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const text = response.data?.choices?.[0]?.message?.content || response.data?.choices?.[0]?.text || '';

    let jsonResponse;
    try {
      jsonResponse = JSON.parse(text.trim());
    } catch (parseError) {
      jsonResponse = { rawResponse: text.trim() };
    }

    res.json(jsonResponse);
  } catch (error) {
    next(error);
  }
};
