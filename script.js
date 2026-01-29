const blogData = {
  title: "JavaScript Patterns Every Frontend Developer Should Know",
  subtitle: "Clean, scalable patterns that separate good code from great code.",
  author: "Gargi",
  date: "March 10, 2025",
  readTime: "6 min read",
  category: "Tech",
  image:
    "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
  content: `
  <p>
    JavaScript has grown from a simple scripting language into the backbone of
    modern web applications. As applications become more complex, writing
    readable, scalable, and maintainable code is no longer optional — it is
    essential.
  </p>

  <p>
    This is where JavaScript design patterns come in. They provide time-tested
    solutions to common problems developers face when structuring frontend
    applications.
  </p>

  <h2>What Are JavaScript Design Patterns?</h2>
  <p>
    Design patterns are reusable solutions to recurring problems in software
    design. Instead of reinventing the wheel, developers rely on patterns to
    build systems that are easier to understand, debug, and extend.
  </p>

  <p>
    In frontend development, patterns help manage state, organize logic, reduce
    code duplication, and improve collaboration between teams.
  </p>

  <h2>Why Every Frontend Developer Should Care</h2>
  <p>
    As projects grow, messy code becomes expensive. Bugs take longer to fix,
    features take longer to ship, and onboarding new developers becomes painful.
  </p>

  <p>
    JavaScript patterns help prevent these problems by enforcing structure and
    consistency. They also make your code easier to test and reason about.
  </p>

  <h2>The Module Pattern</h2>
  <p>
    The Module Pattern allows you to encapsulate logic and expose only what is
    necessary. This prevents global scope pollution and keeps your codebase
    organized.
  </p>

  <p>
    In modern JavaScript, ES modules make this pattern even more powerful by
    allowing clear separation of concerns across files.
  </p>

  <h2>The Observer Pattern</h2>
  <p>
    The Observer Pattern is commonly used for event-driven systems. It allows
    objects to subscribe to changes in other objects without tightly coupling
    them together.
  </p>

  <p>
    This pattern is widely used in UI frameworks, state management libraries,
    and even native browser APIs like event listeners.
  </p>

  <h2>The Factory Pattern</h2>
  <p>
    The Factory Pattern provides a way to create objects without specifying the
    exact class or structure of the object being created.
  </p>

  <p>
    This is especially useful when your application needs to create different
    variations of similar components based on configuration or user input.
  </p>

  <h2>When Not to Use Patterns</h2>
  <p>
    While patterns are powerful, overusing them can be harmful. Applying complex
    patterns to small problems can make code harder to understand instead of
    easier.
  </p>

  <p>
    The key is balance. Patterns should simplify your code, not complicate it.
  </p>

  <h2>Final Thoughts</h2>
  <p>
    JavaScript patterns are not rules — they are tools. The best frontend
    developers understand patterns deeply and apply them thoughtfully.
  </p>

  <p>
    Mastering these patterns will not only improve your code quality but also
    help you think like a software architect, not just a coder.
  </p>
`

};

document.getElementById("blogTitle").innerText = blogData.title;
document.getElementById("blogSubtitle").innerText = blogData.subtitle;
document.getElementById("author").innerText = blogData.author;
document.getElementById("date").innerText = blogData.date;
document.getElementById("readTime").innerText = blogData.readTime;
document.getElementById("coverImage").src = blogData.image;
document.getElementById("blogContent").innerHTML = blogData.content;
