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

