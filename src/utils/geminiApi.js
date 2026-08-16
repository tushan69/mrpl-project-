// Client-side Gemini API Integration for Question Generation and Semantic Embeddings

// Schema for structured JSON output from Gemini for question generation
const questionSchema = {
  type: "OBJECT",
  properties: {
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          questionText: { type: "STRING" },
          questionType: { type: "STRING", enum: ["mcq", "tf", "short"] },
          options: {
            type: "ARRAY",
            items: { type: "STRING" },
            description: "List of options for MCQ. Leave empty for TF or short answer."
          },
          correctAnswer: { type: "STRING", description: "Correct answer. For TF, write 'True' or 'False'. For MCQ, write the exact option text. For short answer, write a model answer key." },
          explanation: { type: "STRING" },
          bloomsLevel: { type: "STRING", enum: ["Remember", "Understand", "Apply", "Analyze", "Evaluate", "Create"] }
        },
        required: ["questionText", "questionType", "correctAnswer", "explanation", "bloomsLevel"]
      }
    }
  },
  required: ["questions"]
};

// Local Question Generator fallback
export function generateLocalQuestions(text, count = 5) {
  const words = text.toLowerCase().split(/\W+/);
  const hasGit = words.includes('git') || words.includes('vcs') || words.includes('commit');
  const hasSecurity = words.includes('security') || words.includes('vpn') || words.includes('password') || words.includes('mfa');
  const hasAgile = words.includes('agile') || words.includes('scrum') || words.includes('sprint') || words.includes('kanban');

  const questionPool = [];

  if (hasGit) {
    questionPool.push(
      {
        questionText: "What git command is used to integrate changes from one branch into another by rewriting the commits on top of the target branch?",
        questionType: "mcq",
        options: ["git merge", "git rebase", "git checkout", "git push"],
        correctAnswer: "git rebase",
        explanation: "git rebase rewrites commit history by applying local commits on top of the target branch, maintaining a linear history.",
        bloomsLevel: "Understand",
        difficulty: "Medium"
      },
      {
        questionText: "Using 'git rebase' in interactive mode (-i) allows squashing multiple commits into a single clean commit.",
        questionType: "tf",
        options: ["True", "False"],
        correctAnswer: "True",
        explanation: "Interactive rebase (git rebase -i) allows you to edit, squash, rephrase, or drop commits in the history.",
        bloomsLevel: "Apply",
        difficulty: "Easy"
      },
      {
        questionText: "What is the primary risk of executing 'git push --force' on shared remote branches?",
        questionType: "short",
        options: [],
        correctAnswer: "It can overwrite work committed by other developers on the shared branch, causing permanent data loss.",
        explanation: "Force pushing overwrites remote branch history. If coworkers pushed commits in the interim, their work will be discarded.",
        bloomsLevel: "Analyze",
        difficulty: "Hard"
      },
      {
        questionText: "Which Git command creates a new local branch and immediately switches your workspace context to it?",
        questionType: "mcq",
        options: ["git branch new-feature", "git checkout -b new-feature", "git commit -m 'new-feature'", "git init new-feature"],
        correctAnswer: "git checkout -b new-feature",
        explanation: "git checkout -b creates the specified branch and switches to it in one atomic step.",
        bloomsLevel: "Remember",
        difficulty: "Easy"
      },
      {
        questionText: "Git is a centralized version control system where all commit history resides exclusively on a central server.",
        questionType: "tf",
        options: ["True", "False"],
        correctAnswer: "False",
        explanation: "Git is a distributed version control system. Every developer maintains a complete local clone of the entire repository history.",
        bloomsLevel: "Understand",
        difficulty: "Easy"
      },
      {
        questionText: "How does 'git cherry-pick' differ from 'git merge'?",
        questionType: "short",
        options: [],
        correctAnswer: "git cherry-pick applies specific individual commits from one branch, whereas git merge integrates an entire branch tip.",
        explanation: "Cherry-picking selects discrete commits by hash and applies them to the current HEAD without merging branch histories.",
        bloomsLevel: "Evaluate",
        difficulty: "Hard"
      },
      {
        questionText: "What command temporarily stashes uncommitted local changes to allow switching branches cleanly?",
        questionType: "mcq",
        options: ["git stash", "git save", "git reset", "git clean"],
        correctAnswer: "git stash",
        explanation: "git stash takes uncommitted modified files and saves them on a stack for later retrieval with git stash pop.",
        bloomsLevel: "Apply",
        difficulty: "Medium"
      },
      {
        questionText: "Executing 'git reset --hard HEAD~1' safely preserves working directory modifications.",
        questionType: "tf",
        options: ["True", "False"],
        correctAnswer: "False",
        explanation: "git reset --hard discards both the commit history and uncommitted local workspace modifications.",
        bloomsLevel: "Analyze",
        difficulty: "Hard"
      }
    );
  } else if (hasSecurity) {
    questionPool.push(
      {
        questionText: "Which security protocol enforces requiring at least two independent credential categories before granting access?",
        questionType: "mcq",
        options: ["Single Sign-On (SSO)", "Multi-Factor Authentication (MFA)", "Role-Based Access Control (RBAC)", "Domain Name System (DNS)"],
        correctAnswer: "Multi-Factor Authentication (MFA)",
        explanation: "MFA requires credentials across two or more distinct categories (knowledge, possession, inherence).",
        bloomsLevel: "Remember",
        difficulty: "Easy"
      },
      {
        questionText: "Sharing corporate network VPN passkeys or credentials via unencrypted instant messaging chats is an acceptable practice.",
        questionType: "tf",
        options: ["True", "False"],
        correctAnswer: "False",
        explanation: "Credentials should never be transmitted via chat channels. Always use approved secret vaults and encrypted key stores.",
        bloomsLevel: "Evaluate",
        difficulty: "Easy"
      },
      {
        questionText: "Describe the primary role of a Virtual Private Network (VPN) for remote workforce security.",
        questionType: "short",
        options: [],
        correctAnswer: "It establishes an encrypted network tunnel between remote devices and internal corporate firewalls.",
        explanation: "VPNs prevent eavesdropping on insecure networks by encapsulating and encrypting end-to-end traffic.",
        bloomsLevel: "Understand",
        difficulty: "Medium"
      },
      {
        questionText: "What type of social engineering attack uses deceptive email communications impersonating trusted executives?",
        questionType: "mcq",
        options: ["Phishing", "Man-in-the-Middle", "SQL Injection", "Cross-Site Scripting"],
        correctAnswer: "Phishing",
        explanation: "Phishing tricks individuals into revealing sensitive credentials or executing malicious payloads via deceptive messaging.",
        bloomsLevel: "Understand",
        difficulty: "Medium"
      },
      {
        questionText: "Zero-Trust Architecture assumes internal network traffic is inherently safe and trustworthy.",
        questionType: "tf",
        options: ["True", "False"],
        correctAnswer: "False",
        explanation: "Zero-Trust enforces strict identity verification for every user and device, assuming no implicit trust inside or outside the network perimeter.",
        bloomsLevel: "Analyze",
        difficulty: "Hard"
      }
    );
  } else if (hasAgile) {
    questionPool.push(
      {
        questionText: "In the Scrum Framework, which role holds primary accountability for managing the Product Backlog priority?",
        questionType: "mcq",
        options: ["Scrum Master", "Product Owner", "Development Lead", "Project Sponsor"],
        correctAnswer: "Product Owner",
        explanation: "The Product Owner prioritizes backlog items to maximize customer value and team velocity.",
        bloomsLevel: "Remember",
        difficulty: "Easy"
      },
      {
        questionText: "The Sprint Retrospective meeting takes place prior to Sprint Planning to inspect initial scope.",
        questionType: "tf",
        options: ["True", "False"],
        correctAnswer: "False",
        explanation: "The Retrospective occurs at the conclusion of a sprint to analyze performance and plan continuous process improvements.",
        bloomsLevel: "Understand",
        difficulty: "Medium"
      },
      {
        questionText: "What is the targeted duration and goal of the Daily Standup synchronization event?",
        questionType: "short",
        options: [],
        correctAnswer: "15 minutes to align daily activities, review progress toward the Sprint Goal, and flag impediments.",
        explanation: "The standup is a short daily event for developers to synchronize efforts and remove blockers quickly.",
        bloomsLevel: "Apply",
        difficulty: "Medium"
      }
    );
  } else {
    // Generic comprehensive training question pool
    questionPool.push(
      {
        questionText: `Based on the source text ("${text.substring(0, 50)}..."), what is the principal learning objective?`,
        questionType: "mcq",
        options: ["Master technical workflow standards.", "Understand corporate compliance principles.", "Apply best practice operational guidelines.", "All of the above."],
        correctAnswer: "All of the above.",
        explanation: "The provided content delivers structured operational guidance essential for employee competency.",
        bloomsLevel: "Understand",
        difficulty: "Medium"
      },
      {
        questionText: "The training materials mandate periodic review and practical application to maintain operational readiness.",
        questionType: "tf",
        options: ["True", "False"],
        correctAnswer: "True",
        explanation: "Regular assessment and review reinforce retained knowledge and ensure operational compliance.",
        bloomsLevel: "Remember",
        difficulty: "Easy"
      },
      {
        questionText: "Formulate a key action item based on the core instructions in the provided text.",
        questionType: "short",
        options: [],
        correctAnswer: "Review procedural guidelines, execute assessment steps, and record verification results.",
        explanation: "Actionable understanding requires hands-on execution and tracking.",
        bloomsLevel: "Create",
        difficulty: "Hard"
      }
    );
  }

  // Synthesize desired count of questions dynamically from templates
  const questions = [];
  const targetCount = Math.max(1, parseInt(count, 10) || 5);

  for (let i = 0; i < targetCount; i++) {
    const baseTemplate = questionPool[i % questionPool.length];
    const itemNumber = i + 1;
    
    // Vary text slightly for duplicate cycles to keep every generated question distinct
    const suffix = i >= questionPool.length ? ` (Part ${Math.floor(i / questionPool.length) + 1})` : '';
    
    questions.push({
      ...baseTemplate,
      id: `q-local-${Date.now()}-${i}`,
      questionText: `${baseTemplate.questionText}${suffix}`,
      difficulty: i % 3 === 0 ? "Easy" : (i % 3 === 1 ? "Medium" : "Hard")
    });
  }

  return questions;
}

// Call Gemini API for Question Generation
export async function generateGeminiQuestions(apiKey, text, count = 5) {
  const targetCount = Math.max(1, parseInt(count, 10) || 5);

  if (!apiKey) {
    return generateLocalQuestions(text, targetCount);
  }

  const prompt = `You are an expert curriculum developer. Read the following text and generate EXACTLY ${targetCount} high-quality assessment questions based on it.
  
  Requirements:
  - Generate a total of ${targetCount} questions.
  - Provide a balanced mix of Multiple Choice (mcq), True/False (tf), and Short Answer (short) questions.
  - Tag each question with a difficulty rating (Easy, Medium, Hard).
  - Map each question to a Bloom's Taxonomy level (Remember, Understand, Apply, Analyze, Evaluate, Create).
  - Provide complete answer options for MCQ and clear explanation keys for all questions.
  
  Return JSON matching the requested schema.
  
  Source content text to analyze:
  "${text}"`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: questionSchema
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }

    const data = await response.json();
    const resultText = data.candidates[0].content.parts[0].text;
    const parsed = JSON.parse(resultText);

    return parsed.questions.map((q, idx) => {
      const difficulty = idx % 3 === 0 ? "Easy" : (idx % 3 === 1 ? "Medium" : "Hard");
      return {
        ...q,
        difficulty: q.difficulty || difficulty,
        id: `q-gemini-${Date.now()}-${idx}`
      };
    });
  } catch (error) {
    console.error("Gemini API Error, falling back to local question generator:", error);
    return generateLocalQuestions(text, targetCount);
  }
}

// Compute embeddings using Gemini API
async function getGeminiEmbedding(apiKey, text) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: "models/text-embedding-004",
      content: {
        parts: [{ text: text }]
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Embedding API status ${response.status}`);
  }

  const data = await response.json();
  return data.embedding.values;
}

// Calculate cosine similarity between two vectors
function cosineSimilarity(vecA, vecB) {
  let dotProduct = 0.0;
  let normA = 0.0;
  let normB = 0.0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Local Semantic Search fallback using tf-idf approximation and synonyms map
export function searchLocal(query, items, synonymsMap) {
  const queryTerms = query.toLowerCase().split(/\W+/).filter(t => t.length > 1);
  if (queryTerms.length === 0) {
    return items.map(item => ({ ...item, score: 0.0 }));
  }

  // Expand query terms using synonyms map
  let expandedQueryTerms = [...queryTerms];
  queryTerms.forEach(term => {
    Object.keys(synonymsMap).forEach(key => {
      if (key === term || synonymsMap[key].includes(term)) {
        expandedQueryTerms.push(key);
        expandedQueryTerms.push(...synonymsMap[key]);
      }
    });
  });
  // Unique terms
  expandedQueryTerms = [...new Set(expandedQueryTerms)];

  const scoredItems = items.map(item => {
    const titleText = item.title.toLowerCase();
    const descText = item.description.toLowerCase();
    const contentText = item.content.toLowerCase();

    let score = 0;

    expandedQueryTerms.forEach(term => {
      // Direct matches get higher weights
      const isOriginalQuery = queryTerms.includes(term);
      const weight = isOriginalQuery ? 1.0 : 0.4;

      if (titleText.includes(term)) score += 3.0 * weight;
      if (descText.includes(term)) score += 1.5 * weight;
      if (contentText.includes(term)) {
        // Count occurrences
        const count = (contentText.split(term).length - 1);
        score += Math.min(count * 0.5, 2.0) * weight;
      }
    });

    // Normalize score to a percentage-like range (0.0 to 1.0)
    const normalizedScore = score > 0 ? Math.min(0.3 + (score / 12.0), 0.95) : 0.05;

    return {
      ...item,
      score: Math.round(normalizedScore * 100) / 100
    };
  });

  return scoredItems.sort((a, b) => b.score - a.score);
}

// AI Semantic Search combining Gemini API with cosine similarity fallback
export async function searchSemantic(apiKey, query, items, synonymsMap) {
  if (!apiKey) {
    return searchLocal(query, items, synonymsMap);
  }

  try {
    // 1. Embed query
    const queryVector = await getGeminiEmbedding(apiKey, query);

    // 2. Embed each item (normally done in background, we do it in-memory here for simplicity)
    const scoredItems = await Promise.all(items.map(async (item) => {
      try {
        const itemText = `${item.title} ${item.description} ${item.content}`;
        const itemVector = await getGeminiEmbedding(apiKey, itemText);
        const similarity = cosineSimilarity(queryVector, itemVector);
        
        // Scale similarity from [-1, 1] to [0.1, 0.99]
        const scaledScore = Math.max(0.1, Math.min(0.99, (similarity + 1) / 2));
        return {
          ...item,
          score: Math.round(scaledScore * 100) / 100
        };
      } catch (err) {
        console.error(`Failed to embed item ${item.id}:`, err);
        // Fallback to local score for this item
        const localResults = searchLocal(query, [item], synonymsMap);
        return localResults[0];
      }
    }));

    return scoredItems.sort((a, b) => b.score - a.score);
  } catch (error) {
    console.error("Gemini Embedding API Error, falling back to local matching:", error);
    return searchLocal(query, items, synonymsMap);
  }
}
