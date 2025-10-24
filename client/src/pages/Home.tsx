import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/**
 * 1024程序员节日祝贺页面
 */
export default function Home() {
  const [displayText, setDisplayText] = useState("");
  const [codeRainChars, setCodeRainChars] = useState<Array<{ id: number; char: string; left: number; delay: number; duration: number }>>([]);
  const fullText = "Happy 1024 Programmer's Day!";

  // 打字机效果
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  // 代码雨效果
  useEffect(() => {
    const chars = "01";
    const rainElements: Array<{ id: number; char: string; left: number; delay: number; duration: number }> = [];
    
    for (let i = 0; i < 50; i++) {
      rainElements.push({
        id: i,
        char: chars[Math.floor(Math.random() * chars.length)],
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 3,
      });
    }
    
    setCodeRainChars(rainElements);
  }, []);

  const features = [
    {
      icon: "💻",
      title: "代码改变世界",
      description: "用键盘敲击出无限可能",
    },
    {
      icon: "🚀",
      title: "创新无止境",
      description: "每一行代码都是新的探索",
    },
    {
      icon: "🎯",
      title: "追求卓越",
      description: "从Bug到Feature的华丽转身",
    },
    {
      icon: "🌟",
      title: "永不止步",
      description: "学习、编码、优化、重构",
    },
  ];

  const funFacts = [
    "为什么是1024？因为 2^10 = 1024，这是程序员最熟悉的数字！",
    "世界上第一个程序员是女性：Ada Lovelace",
    "第一个Bug是真实的虫子，被困在计算机继电器中",
    "Hello World 是编程世界的通用问候语",
  ];

  const jokes = [
    {
      title: "程序员的数数方式",
      content: "0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F, 10...",
      punchline: "十六进制才是真理！"
    },
    {
      title: "为什么程序员总是分不清万圣节和圣诞节？",
      content: "因为 Oct 31 == Dec 25",
      punchline: "（八进制31 = 十进制25）"
    },
    {
      title: "程序员的三大谎言",
      content: "1. 这个bug我明天就修\n2. 代码我都写注释了\n3. 这次改动不会影响其他功能",
      punchline: "你中了几条？😂"
    },
    {
      title: "为什么程序员喜欢黑暗？",
      content: "因为 light attracts bugs!",
      punchline: "光会吸引虫子（Bug）！"
    },
    {
      title: "程序员的人生哲学",
      content: "人生就像一个死循环，除非你遇到了 break",
      punchline: "或者... 遇到了 StackOverflow 💥"
    },
    {
      title: "如何向程序员求婚？",
      content: "while(alive) {\n  love(you);\n}",
      punchline: "承诺一个永不结束的循环 ❤️"
    },
  ];

  const memes = [
    {
      emoji: "☕",
      text: "咖啡 → 代码",
      description: "程序员的能量转换公式"
    },
    {
      emoji: "🐛",
      text: "It's not a bug",
      description: "It's a feature!"
    },
    {
      emoji: "📚",
      text: "Stack Overflow",
      description: "程序员的第二大脑"
    },
    {
      emoji: "⌨️",
      text: "Ctrl+C, Ctrl+V",
      description: "生产力工具（误）"
    },
    {
      emoji: "🔥",
      text: "Works on my machine",
      description: "经典甩锅名言"
    },
    {
      emoji: "💤",
      text: "Sleep is for the weak",
      description: "Deadline前的程序员"
    },
  ];

  const classicQuotes = [
    {
      quote: "Talk is cheap. Show me the code.",
      author: "Linus Torvalds",
      translation: "废话少说，放码过来！"
    },
    {
      quote: "Code never lies, comments sometimes do.",
      author: "Ron Jeffries",
      translation: "代码不会说谎，注释有时会。"
    },
    {
      quote: "There are only two hard things in Computer Science: cache invalidation and naming things.",
      author: "Phil Karlton",
      translation: "计算机科学只有两件难事：缓存失效和命名。"
    },
    {
      quote: "Stay hungry, Stay foolish.",
      author: "Steve Jobs",
      translation: "求知若饥，虚心若愚。"
    },
    {
      quote: "You build it, You run it.",
      author: "Werner Vogels",
      translation: "谁开发，谁运维。"
    },
    {
      quote: "Go big or go home.",
      author: "Meta",
      translation: "要么全力以赴，要么回家睡觉。"
    },
    {
      quote: "Done is better than perfect.",
      author: "Meta",
      translation: "完成胜于完美。"
    },
    {
      quote: "Eating our own dog food.",
      author: "Microsoft",
      translation: "自己的产品自己用（狗粮文化）。"
    },
    {
      quote: "Code is cheap, show me the talk.",
      author: "Anonymous",
      translation: "代码易写，需求难明。"
    },
  ];

  const lovePoems = [
    {
      title: "永恒的循环",
      code: `while (universe.exists()) {
  my.heart.beat(for: you);
  my.love.grow();
  
  if (you.smile()) {
    happiness.max();
  }
}`,
      description: "只要宇宙存在，我的心就为你跳动"
    },
    {
      title: "完美匹配",
      code: `try {
  life.find(you);
  heart.connect(yours);
  future.commit();
} catch (Exception e) {
  // 不可能发生
  // 因为你就是我的异常处理
}`,
      description: "你是我生命中最完美的异常处理"
    },
    {
      title: "承诺",
      code: `const myPromise = new Promise((resolve) => {
  resolve({
    love: Infinity,
    care: Number.MAX_VALUE,
    loyalty: true,
    forever: "always"
  });
});

await myPromise; // 永远兑现`,
      description: "这是一个永远不会被拒绝的承诺"
    },
    {
      title: "唯一的真值",
      code: `function isMyLove(person) {
  return person === you; // 永远返回 true
}

if (isMyLove(you)) {
  console.log("❤️ Forever and always");
}`,
      description: "在我的世界里，你是唯一的真值"
    },
    {
      title: "递归的爱",
      code: `function loveYou(depth = Infinity) {
  console.log("I love you ❤️");
  
  if (depth > 0) {
    loveYou(depth); // 无限递归
  }
}

loveYou(); // Stack overflow with love`,
      description: "我对你的爱会溢出整个调用栈"
    },
    {
      title: "并发的心跳",
      code: `async function ourLife() {
  await Promise.all([
    myHeart.beatWith(yourHeart),
    myDreams.mergeWith(yourDreams),
    myFuture.buildWith(yourFuture)
  ]);
  
  return "Happily ever after";
}`,
      description: "让我们的心跳、梦想和未来并发执行"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden relative">
      {/* 代码雨背景 */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        {codeRainChars.map((item) => (
          <div
            key={item.id}
            className="absolute text-blue-400 code-font text-sm"
            style={{
              left: `${item.left}%`,
              animation: `code-rain ${item.duration}s linear ${item.delay}s infinite`,
            }}
          >
            {item.char}
          </div>
        ))}
      </div>

      {/* 主内容 */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="container min-h-screen flex flex-col items-center justify-center text-center px-4">
          <div className="mb-8 float-animation">
            <div className="text-8xl md:text-9xl font-bold code-font text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400">
              1024
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-glow code-font min-h-[4rem]">
            {displayText}
            <span className="animate-pulse">|</span>
          </h1>

          <p className="text-xl md:text-2xl text-blue-200 mb-12 max-w-3xl">
            致敬每一位用代码创造未来的开发者
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg code-font"
              onClick={() => {
                const element = document.getElementById("features");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {"<探索更多 />"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-blue-400 text-blue-400 hover:bg-blue-400/10 px-8 py-6 text-lg code-font"
              onClick={() => {
                window.open("https://github.com", "_blank");
              }}
            >
              {"/* GitHub */"}
            </Button>
          </div>

          {/* 滚动提示 */}
          <div className="absolute bottom-8 animate-bounce">
            <div className="text-blue-400 text-4xl">↓</div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container py-20 px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 code-font">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              程序员精神
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-slate-900/50 border-blue-500/30 p-6 hover:border-blue-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-blue-300">
                  {feature.title}
                </h3>
                <p className="text-slate-300">{feature.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Love Poems Section - 新增代码情诗 */}
        <section className="container py-20 px-4 bg-gradient-to-b from-transparent via-rose-950/20 to-transparent">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 code-font">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-red-400">
              代码情诗
            </span>
          </h2>
          <p className="text-center text-slate-400 mb-16 code-font">
            {"// 用代码编织浪漫，用逻辑表达爱意 💕"}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {lovePoems.map((poem, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-slate-900/90 to-rose-900/30 border-rose-500/30 p-6 hover:border-rose-400 transition-all duration-300 hover:shadow-lg hover:shadow-rose-500/20 group"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">💝</span>
                  <h3 className="text-lg font-bold text-rose-300">
                    {poem.title}
                  </h3>
                </div>
                <pre className="bg-slate-950/50 rounded-lg p-4 mb-4 overflow-x-auto border border-rose-500/20 group-hover:border-rose-400/40 transition-colors">
                  <code className="text-rose-200 code-font text-xs md:text-sm">
                    {poem.code}
                  </code>
                </pre>
                <p className="text-slate-300 text-sm italic">
                  {poem.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Jokes Section */}
        <section className="container py-20 px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 code-font">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              程序员专属笑话
            </span>
          </h2>
          <p className="text-center text-slate-400 mb-16 code-font">
            // 只有程序员才懂的幽默
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {jokes.map((joke, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-purple-500/30 p-6 hover:border-purple-400 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
              >
                <h3 className="text-lg font-bold mb-3 text-yellow-300">
                  {joke.title}
                </h3>
                <pre className="text-slate-200 mb-3 whitespace-pre-wrap code-font text-sm">
                  {joke.content}
                </pre>
                <p className="text-purple-300 italic text-sm">{joke.punchline}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Memes Section */}
        <section className="container py-20 px-4 bg-slate-900/30">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 code-font">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-400">
              程序员梗图
            </span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {memes.map((meme, index) => (
              <Card
                key={index}
                className="bg-slate-900/70 border-pink-500/30 p-4 hover:border-pink-400 transition-all duration-300 hover:scale-105 text-center"
              >
                <div className="text-4xl mb-2">{meme.emoji}</div>
                <div className="text-sm font-bold text-pink-300 mb-1 code-font">
                  {meme.text}
                </div>
                <div className="text-xs text-slate-400">{meme.description}</div>
              </Card>
            ))}
          </div>
        </section>

        {/* Classic Quotes Section */}
        <section className="container py-20 px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 code-font">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              大师名言
            </span>
          </h2>

          <div className="space-y-6 max-w-4xl mx-auto">
            {classicQuotes.map((item, index) => (
              <Card
                key={index}
                className="bg-gradient-to-r from-slate-900/80 to-emerald-900/20 border-emerald-500/30 p-8 hover:border-emerald-400 transition-all duration-300"
              >
                <blockquote className="text-xl md:text-2xl text-emerald-100 mb-4 italic">
                  "{item.quote}"
                </blockquote>
                <p className="text-emerald-400 font-semibold mb-2">
                  — {item.author}
                </p>
                <p className="text-slate-400 text-sm">{item.translation}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Fun Facts Section */}
        <section className="container py-20 px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 code-font">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
              趣味知识
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {funFacts.map((fact, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-slate-900/80 to-blue-900/30 border-cyan-500/30 p-6 hover:border-cyan-400 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="text-2xl font-bold text-cyan-400 code-font">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <p className="text-slate-200 flex-1">{fact}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Code Block Section */}
        <section className="container py-20 px-4">
          <Card className="bg-slate-900/80 border-green-500/30 p-8 max-w-3xl mx-auto">
            <pre className="code-font text-sm md:text-base overflow-x-auto">
              <code className="text-green-400">
                {`// 程序员的一天
function programmerLife() {
  while (true) {
    coffee.drink();
    code.write();
    bugs.fix();
    
    if (date === "1024") {
      celebrate();
      break;
    }
  }
}

// 祝所有程序员节日快乐！
programmerLife();`}
              </code>
            </pre>
          </Card>
        </section>

        {/* Footer */}
        <footer className="container py-12 px-4 text-center border-t border-blue-500/20">
          <p className="text-slate-400 code-font mb-4">
            {"// Made with ❤️ by developers, for developers"}
          </p>
          <p className="text-blue-400 text-sm">
            © 2024 Happy Programmer's Day | 1024 = 2<sup>10</sup>
          </p>
        </footer>
      </div>
    </div>
  );
}

