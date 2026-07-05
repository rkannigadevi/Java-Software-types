/* Script JS - Programming Fundamentals Educational Platform */

document.addEventListener("DOMContentLoaded", () => {
    // -----------------------------------------------------------------
    // 1. Theme Management (Dark / Light Mode)
    // -----------------------------------------------------------------
    const themeToggle = document.getElementById("checkbox");
    const currentTheme = localStorage.getItem("theme") || "dark";

    document.documentElement.setAttribute("data-theme", currentTheme);
    if (currentTheme === "light") {
        themeToggle.checked = true;
    }

    themeToggle.addEventListener("change", (e) => {
        if (e.target.checked) {
            document.documentElement.setAttribute("data-theme", "light");
            localStorage.setItem("theme", "light");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        }
    });

    // -----------------------------------------------------------------
    // 2. Navigation & Mobile Burger Menu
    // -----------------------------------------------------------------
    const burger = document.querySelector(".burger");
    const navLinksContainer = document.querySelector(".nav-links");
    const navLinks = document.querySelectorAll(".nav-link");
    const header = document.querySelector("header");

    burger.addEventListener("click", () => {
        navLinksContainer.classList.toggle("active");
        const icon = burger.querySelector("i");
        if (navLinksContainer.classList.contains("active")) {
            icon.className = "fas fa-times";
        } else {
            icon.className = "fas fa-bars";
        }
    });

    // Collapse navigation on link click (mobile)
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinksContainer.classList.remove("active");
            burger.querySelector("i").className = "fas fa-bars";
        });
    });

    // Scroll styling header
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("header-scrolled");
        } else {
            header.classList.remove("header-scrolled");
        }
        updateScrollIndicator();
        highlightActiveSection();
    });

    // -----------------------------------------------------------------
    // 3. Learning Progress Tracker
    // -----------------------------------------------------------------
    const progressSections = [
        "software-types",
        "languages",
        "evolution",
        "open-closed",
        "compiler-interpreter",
        "independence",
        "procedural-oop",
        "quiz",
        "summary"
    ];

    // Load progress from localStorage
    let userProgress = JSON.parse(localStorage.getItem("learningProgress")) || {};
    
    // Setup Circle Progress in Header
    const circle = document.querySelector('.progress-ring__circle');
    let radius, circumference;
    if (circle) {
        radius = circle.r.baseVal.value;
        circumference = radius * 2 * Math.PI;
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;
    }

    function setCircleProgress(percent) {
        if (!circle) return;
        const offset = circumference - (percent / 100) * circumference;
        circle.style.strokeDashoffset = offset;
        document.querySelector(".progress-text").textContent = `${Math.round(percent)}%`;
    }

    // Update global progress bar & ring
    function updateOverallProgress() {
        const completedCount = progressSections.reduce((count, sectionId) => {
            return count + (userProgress[sectionId] ? 1 : 0);
        }, 0);
        const percent = (completedCount / progressSections.length) * 100;
        
        // Update circular indicator in navbar
        setCircleProgress(percent);
        
        // Update top linear indicator
        const topBar = document.querySelector(".scroll-progress-bar");
        if (topBar) {
            topBar.style.width = `${percent}%`;
        }
    }

    // Connect Section Completion Buttons
    const completionToggles = document.querySelectorAll(".mark-complete-btn");
    completionToggles.forEach(btn => {
        const sectionId = btn.getAttribute("data-section");
        
        // Initialize state
        if (userProgress[sectionId]) {
            markSectionButtonComplete(btn);
        }

        btn.addEventListener("click", () => {
            userProgress[sectionId] = !userProgress[sectionId];
            localStorage.setItem("learningProgress", JSON.stringify(userProgress));
            
            if (userProgress[sectionId]) {
                markSectionButtonComplete(btn);
                showNotification("Progress updated! Section completed.");
            } else {
                resetSectionButton(btn);
            }
            updateOverallProgress();
        });
    });

    function markSectionButtonComplete(btn) {
        btn.innerHTML = `<i class="fas fa-check-circle"></i> Section Completed`;
        btn.classList.remove("btn-secondary");
        btn.classList.add("btn-accent");
    }

    function resetSectionButton(btn) {
        btn.innerHTML = `<i class="far fa-circle"></i> Mark as Completed`;
        btn.classList.remove("btn-accent");
        btn.classList.add("btn-secondary");
    }

    function showNotification(msg) {
        const toast = document.createElement("div");
        toast.style.position = "fixed";
        toast.style.bottom = "20px";
        toast.style.left = "50%";
        toast.style.transform = "translateX(-50%) translateY(100px)";
        toast.style.background = "rgba(16, 185, 129, 0.95)";
        toast.style.color = "white";
        toast.style.padding = "0.75rem 1.5rem";
        toast.style.borderRadius = "50px";
        toast.style.fontSize = "0.9rem";
        toast.style.fontWeight = "600";
        toast.style.zIndex = "2000";
        toast.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
        toast.style.transition = "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
        toast.textContent = msg;

        document.body.appendChild(toast);
        setTimeout(() => toast.style.transform = "translateX(-50%) translateY(0)", 100);
        setTimeout(() => {
            toast.style.transform = "translateX(-50%) translateY(100px)";
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    // Scroll progress bar calculations (Alternative scroll depth handler if no section completes)
    function updateScrollIndicator() {
        // Fallback or secondary scroll indicator if desired
    }

    // Active link highlighting on scroll
    function highlightActiveSection() {
        let current = "";
        const scrollPos = window.scrollY + 200;

        progressSections.forEach(id => {
            const el = document.getElementById(id);
            if (el && el.offsetTop <= scrollPos) {
                current = id;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    }

    // -----------------------------------------------------------------
    // 4. Section 1: Software Types Expansion & Tab toggling
    // -----------------------------------------------------------------
    const showMoreBtn = document.getElementById("show-more-utilities");
    const showMorePanel = document.getElementById("utilities-panel");

    if (showMoreBtn && showMorePanel) {
        showMoreBtn.addEventListener("click", () => {
            showMorePanel.classList.toggle("active");
            if (showMorePanel.classList.contains("active")) {
                showMoreBtn.innerHTML = `Show Less <i class="fas fa-chevron-up"></i>`;
                showMorePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
            } else {
                showMoreBtn.innerHTML = `Show Utilities & Drivers <i class="fas fa-chevron-down"></i>`;
            }
        });
    }

    // Tabbed Comparison Tables
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const tabId = btn.getAttribute("data-tab");
            
            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(tabId).classList.add("active");
        });
    });

    // -----------------------------------------------------------------
    // 5. Section 2: Programming Languages Level Slider
    // -----------------------------------------------------------------
    const levelSlider = document.getElementById("lang-level-slider");
    const codeDisplay = document.getElementById("slider-code");
    const codeDesc = document.getElementById("slider-code-desc");
    const codeTitle = document.getElementById("slider-code-title");

    const codeLevels = {
        1: {
            title: "Low-Level: Machine Code (Binary)",
            desc: "This is what the CPU actually executes. Notice that it is completely made of 1s and 0s (binary electrical signals). It is almost impossible for a human to write directly without errors.",
            code: `// Machine instructions loaded in memory registers
01001000  01100101  01101100  01101100  01101111
00100000  01010111  01101111  01110010  01101100
01100100  00100001  00001010`
        },
        2: {
            title: "Low-Level: Assembly Language",
            desc: "Assembly introduces 'mnemonics' (short text abbreviations like MOV, INT) instead of raw binary, making it slightly readable. It still relates 1-to-1 with hardware registers.",
            code: `; Intel 8086 Assembly to print 'Hello World'
.model small
.stack 100h
.data
    msg db 'Hello World!$'
.code
main:
    mov ax, @data
    mov ds, ax
    mov dx, offset msg
    mov ah, 09h      ; interrupt to print string
    int 21h          ; DOS Service Call
    mov ah, 4Ch
    int 21h`
        },
        3: {
            title: "Middle-Level: C Language",
            desc: "C combines high-level syntax structure (loops, functions) with low-level capabilities (pointers, direct memory addresses). It acts as a bridge between human logic and CPU execution.",
            code: `/* C Program: High readability, close-to-metal memory control */
#include <stdio.h>

int main() {
    char message[] = "Hello World!";
    char *ptr = message; // Pointer accessing memory directly
    
    while(*ptr != '\\0') {
        printf("%c", *ptr);
        ptr++;
    }
    return 0;
}`
        },
        4: {
            title: "High-Level: Python Language",
            desc: "Python features syntax that reads like standard English. The underlying memory allocation, garbage collection, and hardware translation are entirely handled for you, maximizing development speed.",
            code: `# Python Program: Highly abstract, developer-friendly
def greet(name):
    print(f"Hello, {name}!")

greet("World")`
        }
    };

    if (levelSlider) {
        levelSlider.addEventListener("input", (e) => {
            const level = e.target.value;
            const data = codeLevels[level];
            if (data) {
                codeTitle.textContent = data.title;
                codeDesc.textContent = data.desc;
                codeDisplay.textContent = data.code;
            }
        });
    }

    // -----------------------------------------------------------------
    // 6. Section 3: Timeline Accordion Collapse
    // -----------------------------------------------------------------
    const timelineItems = document.querySelectorAll(".timeline-item");

    timelineItems.forEach(item => {
        const card = item.querySelector(".timeline-card");
        card.addEventListener("click", () => {
            const isActive = item.classList.contains("active");
            
            // Collapse all
            timelineItems.forEach(i => i.classList.remove("active"));
            
            // Toggle clicked
            if (!isActive) {
                item.classList.add("active");
            }
        });
    });

    // -----------------------------------------------------------------
    // 7. Section 4: Open Source vs Proprietary Recipe Playground
    // -----------------------------------------------------------------
    const openIngredients = document.querySelectorAll("#open-recipe-ingredients .ingredient-badge");
    const propIngredients = document.querySelectorAll("#prop-recipe-ingredients .ingredient-badge");
    const openRecipeCode = document.getElementById("open-recipe-output");
    const openRecipeNotes = document.getElementById("open-recipe-notes");

    let currentOpenIngredients = ["Tomato Sauce", "Mozzarella Cheese"];

    function updateOpenRecipeDisplay() {
        if (!openRecipeCode) return;
        let recipeText = `// Pizza Recipe (Open Source Edition)\n`;
        recipeText += `Ingredients:\n`;
        currentOpenIngredients.forEach(item => {
            recipeText += ` - [x] ${item}\n`;
        });
        const notes = openRecipeNotes.value.trim();
        if (notes) {
            recipeText += `Developer/Chef Notes: "${notes}"\n`;
        }
        recipeText += `Status: Shared with community under GPL License.`;
        openRecipeCode.textContent = recipeText;
    }

    openIngredients.forEach(badge => {
        badge.addEventListener("click", () => {
            const name = badge.textContent.replace(/[+-]\s*/, "").trim();
            if (currentOpenIngredients.includes(name)) {
                currentOpenIngredients = currentOpenIngredients.filter(i => i !== name);
                badge.classList.remove("added");
                badge.innerHTML = `<i class="fas fa-plus"></i> ${name}`;
            } else {
                currentOpenIngredients.push(name);
                badge.classList.add("added");
                badge.innerHTML = `<i class="fas fa-check"></i> ${name}`;
            }
            updateOpenRecipeDisplay();
        });
    });

    if (openRecipeNotes) {
        openRecipeNotes.addEventListener("input", updateOpenRecipeDisplay);
    }

    propIngredients.forEach(badge => {
        badge.addEventListener("click", () => {
            alert("Copyright Infringement Warning!\n\nThis proprietary recipe is intellectual property. Modifying ingredients, checking source recipes, or sharing adaptations is strictly prohibited under the EULA (End User License Agreement).");
        });
    });

    updateOpenRecipeDisplay();

    // -----------------------------------------------------------------
    // 8. Section 5: Compiler vs Interpreter Playground
    // -----------------------------------------------------------------
    const compileBtn = document.getElementById("btn-compile");
    const interpretBtn = document.getElementById("btn-interpret");
    const interpretErrBtn = document.getElementById("btn-interpret-err");
    const terminalC = document.getElementById("terminal-compile");
    const terminalPy = document.getElementById("terminal-interpret");
    const cLines = document.querySelectorAll("#code-c .editor-line");
    const pyLines = document.querySelectorAll("#code-py .editor-line");

    let compilerRunning = false;
    let interpreterRunning = false;

    // Compiler Action
    if (compileBtn) {
        compileBtn.addEventListener("click", () => {
            if (compilerRunning) return;
            compilerRunning = true;
            compileBtn.disabled = true;
            terminalC.textContent = "gcc -o main main.c\n";
            
            // Highlight C files
            let step = 0;
            const steps = [
                { text: "> [1/4] Preprocessing & Tokenization...\n", delay: 400 },
                { text: "> [2/4] Compilation: Building abstract syntax tree (AST)...\n", delay: 800 },
                { text: "> [3/4] Assembly & Code Optimization: Translating instructions for CPU...\n", delay: 1200 },
                { text: "> [4/4] Linking: Merging system libraries & outputting executable 'main.exe'\n\n", delay: 1600 },
                { text: "./main.exe\n", delay: 2000 },
                { text: "Output: The sum of x and y is 15\n\n", delay: 2200 },
                { text: "Execution Summary:\n- Build Time: 184ms\n- CPU Execution Time: 0.08ms (Compiled binary executes natively)", delay: 2500 }
            ];

            steps.forEach(s => {
                setTimeout(() => {
                    terminalC.textContent += s.text;
                    terminalC.scrollTop = terminalC.scrollHeight;
                }, s.delay);
            });

            setTimeout(() => {
                compileBtn.disabled = false;
                compilerRunning = false;
            }, 2600);
        });
    }

    // Helper to highlight a line
    function highlightLine(lines, index, className = "highlight") {
        lines.forEach(l => l.classList.remove("highlight", "error-highlight"));
        if (index >= 0 && index < lines.length) {
            lines[index].classList.add(className);
        }
    }

    // Interpreter Action (Success Case)
    if (interpretBtn) {
        interpretBtn.addEventListener("click", () => {
            if (interpreterRunning) return;
            interpreterRunning = true;
            interpretBtn.disabled = true;
            if (interpretErrBtn) interpretErrBtn.disabled = true;
            
            terminalPy.textContent = "python main.py\n";
            let currentLine = 0;
            
            const lineExecutions = [
                { log: "> Interpreting line 1: Declaring variable x\n  Console: [x = 5 allocated in memory]\n", delay: 1000 },
                { log: "> Interpreting line 2: Declaring variable y\n  Console: [y = 10 allocated in memory]\n", delay: 2000 },
                { log: "> Interpreting line 3: Outputting step\n  Output: Step 1: x = 5\n", delay: 3000 },
                { log: "> Interpreting line 4: Outputting step\n  Output: Step 2: y = 10\n", delay: 4000 },
                { log: "> Interpreting line 5: Outputting sum\n  Output: Step 3: Sum = 15\n\nExecution Summary:\n- Compilation: None (executed statement-by-statement)\n- Execution overhead: 5000ms (Slower translation layer)", delay: 5000 }
            ];

            // Start highlighting line 1
            highlightLine(pyLines, 0);

            lineExecutions.forEach((exec, idx) => {
                setTimeout(() => {
                    terminalPy.textContent += exec.log;
                    terminalPy.scrollTop = terminalPy.scrollHeight;
                    
                    if (idx < pyLines.length - 1) {
                        highlightLine(pyLines, idx + 1);
                    } else {
                        highlightLine(pyLines, -1); // clear
                    }
                }, exec.delay);
            });

            setTimeout(() => {
                interpretBtn.disabled = false;
                if (interpretErrBtn) interpretErrBtn.disabled = false;
                interpreterRunning = false;
            }, 6000);
        });
    }

    // Interpreter Action (Runtime Error Case)
    if (interpretErrBtn) {
        interpretErrBtn.addEventListener("click", () => {
            if (interpreterRunning) return;
            interpreterRunning = true;
            interpretBtn.disabled = true;
            interpretErrBtn.disabled = true;

            terminalPy.textContent = "python main.py (Runtime Error Run)\n";
            highlightLine(pyLines, 0);

            setTimeout(() => {
                terminalPy.textContent += "> Interpreting line 1: Declaring variable x\n  Console: [x = 5 allocated]\n";
                highlightLine(pyLines, 1);
            }, 1000);

            setTimeout(() => {
                terminalPy.textContent += "> Interpreting line 2: Declaring variable y\n  Console: [y = 10 allocated]\n";
                highlightLine(pyLines, 2);
            }, 2000);

            setTimeout(() => {
                terminalPy.textContent += "> Interpreting line 3: Outputting step\n  Output: Step 1: x = 5\n";
                highlightLine(pyLines, 3);
            }, 3000);

            setTimeout(() => {
                terminalPy.textContent += "> Interpreting line 4: Outputting step\n  Output: Step 2: y = 10\n";
                highlightLine(pyLines, 4, "error-highlight");
            }, 4000);

            setTimeout(() => {
                terminalPy.textContent += `\nTraceback (most recent call last):
  File "main.py", line 5, in <module>
    print("Step 3: Sum =", x + z)
NameError: name 'z' is not defined

> Execution CRASHED at Line 5! 
(Notice how Lines 1-4 executed and printed successfully BEFORE the crash. This is dynamic line-by-line interpretation!)`;
                terminalPy.scrollTop = terminalPy.scrollHeight;
            }, 5000);

            setTimeout(() => {
                interpretBtn.disabled = false;
                interpretErrBtn.disabled = false;
                interpreterRunning = false;
            }, 5500);
        });
    }

    // -----------------------------------------------------------------
    // 9. Section 6: JVM Charger Demonstration
    // -----------------------------------------------------------------
    const devButtons = document.querySelectorAll(".device-btn");
    const devScreen = document.getElementById("charger-screen");
    const devConsole = document.getElementById("charger-console-log");

    const deviceSpecs = {
        windows: {
            title: "Windows PC powering up...",
            icon: "fa-windows",
            log: "Bytecode -> JVM.dll (Windows Virtual Machine) -> x86 Machine Instructions -> Program runs on Windows OS!"
        },
        mac: {
            title: "Mac OS powering up...",
            icon: "fa-apple",
            log: "Bytecode -> JVM.app (MacOS Virtual Machine) -> ARM/M1/Intel Machine Instructions -> Program runs on macOS!"
        },
        linux: {
            title: "Linux Server powering up...",
            icon: "fa-linux",
            log: "Bytecode -> JVM.sh (Linux Virtual Machine) -> POSIX System Instructions -> Program runs on Ubuntu/RedHat kernel!"
        }
    };

    devButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const devId = btn.getAttribute("data-device");
            devButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const spec = deviceSpecs[devId];
            if (spec && devScreen && devConsole) {
                // Power animation on screen
                devScreen.innerHTML = `
                    <div style="text-align:center; animation: fadeIn 0.5s;">
                        <i class="fab ${spec.icon}" style="font-size:3rem; color:var(--accent-secondary); margin-bottom:1rem;"></i>
                        <div style="font-weight:700;">${spec.title}</div>
                    </div>
                `;
                devConsole.textContent = spec.log;
            }
        });
    });

    // -----------------------------------------------------------------
    // 10. Section 7: OOP Dog Visualizer
    // -----------------------------------------------------------------
    const barkBtn = document.getElementById("oop-bark");
    const eatBtn = document.getElementById("oop-eat");
    const runBtn = document.getElementById("oop-run");
    const inputName = document.getElementById("dog-name-input");
    const inputAge = document.getElementById("dog-age-input");
    
    const propName = document.getElementById("dog-prop-name");
    const propAge = document.getElementById("dog-prop-age");
    const dogConsole = document.getElementById("dog-console-text");

    const dogBubble = document.getElementById("dog-bubble");
    const dogBowl = document.getElementById("dog-bowl");
    const dogSvg = document.getElementById("dog-visual-svg");

    let isDogAnimating = false;

    // Sync input to properties
    if (inputName) {
        inputName.addEventListener("input", (e) => {
            const name = e.target.value || "Doggy";
            propName.textContent = name;
            dogConsole.textContent = `class Dog properties updated: name = "${name}"`;
        });
    }

    if (inputAge) {
        inputAge.addEventListener("input", (e) => {
            const age = e.target.value || "1";
            propAge.textContent = age;
            dogConsole.textContent = `class Dog properties updated: age = ${age}`;
        });
    }

    // OOP Methods trigger animations
    function clearDogClasses() {
        dogSvg.classList.remove("dog-bark-anim", "dog-eat-anim", "dog-run-anim");
    }

    if (barkBtn) {
        barkBtn.addEventListener("click", () => {
            if (isDogAnimating) return;
            isDogAnimating = true;
            clearDogClasses();

            const name = propName.textContent;
            dogConsole.textContent = `>>> Calling ${name}.bark() method:\n`;
            
            // Animation trigger
            dogSvg.style.transform = "scale(1.05)";
            dogBubble.style.display = "block";
            dogBubble.textContent = "Woof! Woof!";
            
            // Sound effect visualizer
            let barkTimer = 0;
            const interval = setInterval(() => {
                dogConsole.textContent += `[Sound Wave] Woof! `;
                barkTimer++;
                if (barkTimer > 4) clearInterval(interval);
            }, 200);

            setTimeout(() => {
                dogBubble.style.display = "none";
                dogSvg.style.transform = "scale(1)";
                isDogAnimating = false;
            }, 1500);
        });
    }

    if (eatBtn) {
        eatBtn.addEventListener("click", () => {
            if (isDogAnimating) return;
            isDogAnimating = true;
            clearDogClasses();

            const name = propName.textContent;
            dogConsole.textContent = `>>> Calling ${name}.eat() method:\n`;
            dogBowl.style.opacity = "1";
            
            // Feed eating steps
            setTimeout(() => {
                dogConsole.textContent += `${name} approaches the food bowl...\n`;
                dogSvg.style.transform = "translateX(-20px) rotate(5deg)";
            }, 400);

            setTimeout(() => {
                dogConsole.textContent += `Chomp chomp chomp! Tasty kibbles!\n`;
                dogSvg.style.transform = "translateX(-20px) translateY(10px) rotate(-5deg)";
                const kibbles = document.getElementById("bowl-kibbles");
                if (kibbles) kibbles.style.fill = "transparent"; // bowl empty
            }, 1200);

            setTimeout(() => {
                dogConsole.textContent += `Eating complete. Satisfied!\n`;
                dogSvg.style.transform = "translate(0) rotate(0)";
                dogBowl.style.opacity = "0";
                
                // reset kibbles
                setTimeout(() => {
                    const kibbles = document.getElementById("bowl-kibbles");
                    if (kibbles) kibbles.style.fill = "#78350f";
                }, 400);
                
                isDogAnimating = false;
            }, 2500);
        });
    }

    if (runBtn) {
        runBtn.addEventListener("click", () => {
            if (isDogAnimating) return;
            isDogAnimating = true;
            clearDogClasses();

            const name = propName.textContent;
            dogConsole.textContent = `>>> Calling ${name}.run() method:\n`;
            
            // CSS keyframes or JS movement
            let runPos = 0;
            let direction = 1;
            const runInterval = setInterval(() => {
                runPos += 8 * direction;
                dogSvg.style.transform = `translateX(${runPos}px) translateY(${Math.sin(runPos/10)*5}px)`;
                if (runPos > 80) direction = -1;
                if (runPos < -80) direction = 1;
            }, 50);

            setTimeout(() => {
                clearInterval(runInterval);
                dogSvg.style.transform = "translate(0) scale(1)";
                dogConsole.textContent += `${name} returns to starting spot and sits down.`;
                isDogAnimating = false;
            }, 3000);
        });
    }

    // -----------------------------------------------------------------
    // 11. Checkpoint Quizzes
    // -----------------------------------------------------------------
    const checkpointContainers = document.querySelectorAll(".checkpoint-quiz");
    
    checkpointContainers.forEach(container => {
        const btns = container.querySelectorAll(".checkpoint-btn");
        const feedback = container.querySelector(".checkpoint-feedback");

        btns.forEach(btn => {
            btn.addEventListener("click", () => {
                const isCorrect = btn.getAttribute("data-correct") === "true";
                
                // Clear previous states
                btns.forEach(b => {
                    b.classList.remove("correct", "incorrect");
                    b.disabled = true;
                });

                if (isCorrect) {
                    btn.classList.add("correct");
                    feedback.style.display = "block";
                    feedback.style.backgroundColor = "rgba(16, 185, 129, 0.1)";
                    feedback.style.color = "var(--accent-tertiary)";
                    feedback.innerHTML = `<strong>Correct!</strong> ${feedback.getAttribute("data-exp")}`;
                    container.classList.add("completed");
                } else {
                    btn.classList.add("incorrect");
                    feedback.style.display = "block";
                    feedback.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
                    feedback.style.color = "#ef4444";
                    feedback.innerHTML = `<strong>Incorrect.</strong> ${feedback.getAttribute("data-exp")}`;
                    
                    // highlight correct one
                    btns.forEach(b => {
                        if (b.getAttribute("data-correct") === "true") {
                            b.classList.add("correct");
                        }
                    });
                }
            });
        });
    });

    // -----------------------------------------------------------------
    // 12. Section 8: Main 15-Question Quiz Engine
    // -----------------------------------------------------------------
    const quizQuestions = [
        {
            q: "Which of the following is the best analogy for Operating System software?",
            o: ["A specialized kitchen appliance like a microwave oven", "The electrical wiring and foundation utility lines inside a building", "A cooking recipe you share with your friends", "A high-speed luggage container traveling to another city"],
            a: 1,
            exp: "Operating System (System Software) is like the electrical wiring/piping inside a house: it builds the foundational environment for specialized applications (appliances) to run."
        },
        {
            q: "Operating Systems, Device Drivers, and Antivirus Utilities fall under which classification?",
            o: ["Application Software", "Open Source Recipes", "System Software", "High-Level Programming Languages"],
            a: 2,
            exp: "Operating systems, utility suites, and device drivers manage hardware and core computer processes directly, classifying them as System Software."
        },
        {
            q: "What defines low-level assembly language compared to machine code?",
            o: ["Assembly uses readable text mnemonics like MOV and ADD instead of raw binary 1s and 0s", "Assembly is highly portable across different CPU architectures", "Assembly doesn't need to be converted to machine code to run", "Assembly is written in plain conversational English"],
            a: 0,
            exp: "Assembly uses short abbreviations (mnemonics) representing underlying hardware opcodes, saving developers from typing binary lines directly."
        },
        {
            q: "Why is C often classified as a 'Middle-Level' programming language?",
            o: ["It can only compile on older operating systems", "It supports high-level code structures while retaining low-level memory control (pointers)", "It is executed exactly halfway compiled and halfway interpreted", "It is only used for educational school projects"],
            a: 1,
            exp: "C allows high-level abstractions like functions and structs, but provides low-level, close-to-metal capabilities like pointer operations to directly handle RAM blocks."
        },
        {
            q: "Which programming language was created by Dennis Ritchie in 1972 at Bell Labs?",
            o: ["ALGOL", "FORTRAN", "Java", "C"],
            a: 3,
            exp: "Dennis Ritchie designed C in 1972 at Bell Labs to write utility programs for the Unix Operating System."
        },
        {
            q: "If a software code recipe can be read, modified, and redistributed by anyone, what is it called?",
            o: ["Proprietary Software", "Device Driver", "Open Source Software", "Procedural Blueprint"],
            a: 2,
            exp: "Open Source licensing permits developers worldwide to view code, adjust features, rebuild projects, and share updates freely."
        },
        {
            q: "Which statement is true regarding the execution of Compiled vs Interpreted languages?",
            o: ["An interpreter executes the whole file at once, whereas a compiler executes statement-by-statement", "A compiler builds a standalone machine binary once; an interpreter translates line-by-line during runtime", "Compilers execute slower at runtime compared to interpreters", "Interpreters inspect all code errors before running any statements"],
            a: 1,
            exp: "Compilers translate code into standalone binary machine assets beforehand. Interpreters translate and run instructions line-by-line as the program runs."
        },
        {
            q: "What happens when an interpreter encounters a runtime error on Line 5 of a program?",
            o: ["It reports the error before executing any code", "It automatically repairs the error and completes the run", "It runs Lines 1 through 4 successfully and crashes immediately on Line 5", "The compiled binary refuses to build"],
            a: 2,
            exp: "Since interpreters execute statement-by-statement, they run all instructions before the fault line, then crash immediately upon hitting the invalid code line."
        },
        {
            q: "What makes Java 'Platform Independent' (Write Once, Run Anywhere)?",
            o: ["It compiles directly into raw machine code for all Operating Systems", "It uses JVM to translate compiled intermediate Bytecode (.class) on different operating systems", "It is written in basic binary numbers that macOS, Windows, and Linux share natively", "It does not require compilation at all"],
            a: 1,
            exp: "Java source code compiles into intermediate Bytecode. The target platform's Java Virtual Machine (JVM) reads this Bytecode and translates it into appropriate OS machine codes dynamically."
        },
        {
            q: "Which analogy best highlights the difference between Platform Independence and Portability?",
            o: ["A universal charger socket (Independence) vs carrying packed luggage requiring reorganization (Portability)", "Electric house wiring (Independence) vs kitchen appliance microwave (Portability)", "Secret family recipe (Independence) vs open kitchen recipe (Portability)", "Compile time (Independence) vs Interpreter execution (Portability)"],
            a: 0,
            exp: "Java acts like a universal charging cable fitting any device socket (Independence). C code can travel to other platforms but requires unpacking and recompiling (Portability)."
        },
        {
            q: "In Object-Oriented Programming, what is a Class?",
            o: ["An active simulation running on a desktop screen", "A function processing raw math equations", "A blueprint or template that defines properties and methods for creating objects", "An isolated device driver for printer connections"],
            a: 2,
            exp: "A class acts as the blueprint/model describing what attributes (data) and actions (behaviors) a created object instance will possess."
        },
        {
            q: "Which OOP Pillar is defined as: 'Hiding internal object details and showing only necessary interfaces'?",
            o: ["Inheritance", "Abstraction", "Polymorphism", "Encapsulation"],
            a: 1,
            exp: "Abstraction hides complex inner mechanics (like a car engine's cylinders) and provides simple external interfaces (the steering wheel and pedals)."
        },
        {
            q: "What is the OOP concept of Polymorphism?",
            o: ["Restricting code access to authorized user profiles", "Allowing a single interface or method name to perform different actions based on the object calling it", "Passing attributes from a parent class to a child class", "Packaging functions and variables inside a single capsule"],
            a: 1,
            exp: "Polymorphism means 'many forms'. It lets different object classes handle the same method signature in their own specialized way (e.g. Dog.makeSound() barks, Cat.makeSound() meows)."
        },
        {
            q: "Following a baking recipe step-by-step is an analogy for which programming paradigm?",
            o: ["Object-Oriented Programming (OOP)", "Assembly Language Instruction", "Procedural Programming", "Platform Portability"],
            a: 2,
            exp: "Procedural Programming structures systems as a logical, step-by-step sequence of commands and function calls, similar to following a recipe."
        },
        {
            q: "Which language is considered fully Object-Oriented, compiling to bytecode?",
            o: ["C Language", "Java", "Assembly", "ALGOL"],
            a: 1,
            exp: "Java is built from the ground up around OOP structures and compiles into intermediate Bytecode run inside a Virtual Machine."
        }
    ];

    let currentQIdx = 0;
    let quizScore = 0;
    let selectedAns = null;
    let shuffledQuestions = [];

    const startQuizBtn = document.getElementById("quiz-start-btn");
    const quizSetupArea = document.getElementById("quiz-setup-area");
    const quizPlayArea = document.getElementById("quiz-play-area");
    const quizResultsArea = document.getElementById("quiz-results-area");

    const qNumText = document.getElementById("quiz-q-number");
    const qBodyText = document.getElementById("quiz-question");
    const qOptionsBox = document.getElementById("quiz-options");
    const qFeedbackBox = document.getElementById("quiz-feedback");
    const qNextBtn = document.getElementById("quiz-next-btn");
    const qProgressBar = document.getElementById("quiz-progress");

    const restartQuizBtn = document.getElementById("quiz-restart-btn");

    function shuffleArray(array) {
        let arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    if (startQuizBtn) {
        startQuizBtn.addEventListener("click", () => {
            quizSetupArea.style.display = "none";
            quizPlayArea.style.display = "block";
            shuffledQuestions = shuffleArray(quizQuestions);
            currentQIdx = 0;
            quizScore = 0;
            loadQuestion();
        });
    }

    function loadQuestion() {
        selectedAns = null;
        qFeedbackBox.style.display = "none";
        qNextBtn.style.display = "none";
        
        const qData = shuffledQuestions[currentQIdx];
        qNumText.textContent = `Question ${currentQIdx + 1} of ${shuffledQuestions.length}`;
        qBodyText.textContent = qData.q;
        
        // Update progress bar
        const percent = ((currentQIdx) / shuffledQuestions.length) * 100;
        qProgressBar.style.width = `${percent}%`;

        qOptionsBox.innerHTML = "";
        qData.o.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.className = "quiz-option-btn";
            btn.innerHTML = `<span>${opt}</span> <i class="far fa-circle"></i>`;
            btn.addEventListener("click", () => selectOption(idx, btn));
            qOptionsBox.appendChild(btn);
        });
    }

    function selectOption(idx, btnElement) {
        if (selectedAns !== null) return; // Answered already
        selectedAns = idx;

        const qData = shuffledQuestions[currentQIdx];
        const optionBtns = qOptionsBox.querySelectorAll(".quiz-option-btn");
        
        optionBtns.forEach((btn, bIdx) => {
            btn.style.cursor = "not-allowed";
            if (bIdx === qData.a) {
                // Correct answer
                btn.classList.add("correct");
                btn.querySelector("i").className = "fas fa-check-circle";
            }
        });

        if (idx === qData.a) {
            quizScore++;
            qFeedbackBox.className = "quiz-feedback-box correct";
            qFeedbackBox.querySelector(".quiz-feedback-title").className = "quiz-feedback-title correct";
            qFeedbackBox.querySelector(".quiz-feedback-title").innerHTML = `<i class="fas fa-check-circle"></i> Correct!`;
        } else {
            btnElement.classList.add("incorrect");
            btnElement.querySelector("i").className = "fas fa-times-circle";
            qFeedbackBox.className = "quiz-feedback-box incorrect";
            qFeedbackBox.querySelector(".quiz-feedback-title").className = "quiz-feedback-title incorrect";
            qFeedbackBox.querySelector(".quiz-feedback-title").innerHTML = `<i class="fas fa-times-circle"></i> Incorrect`;
        }

        qFeedbackBox.querySelector(".quiz-feedback-explanation").textContent = qData.exp;
        qFeedbackBox.style.display = "block";
        qNextBtn.style.display = "inline-flex";
        qProgressBar.style.width = `${((currentQIdx + 1) / shuffledQuestions.length) * 100}%`;
    }

    if (qNextBtn) {
        qNextBtn.addEventListener("click", () => {
            currentQIdx++;
            if (currentQIdx < shuffledQuestions.length) {
                loadQuestion();
            } else {
                showQuizResults();
            }
        });
    }

    function showQuizResults() {
        quizPlayArea.style.display = "none";
        quizResultsArea.style.display = "block";

        const percent = Math.round((quizScore / shuffledQuestions.length) * 100);
        document.getElementById("quiz-score-num").textContent = quizScore;
        document.getElementById("quiz-score-pct").textContent = `%`;
        
        const perfMsg = document.getElementById("quiz-perf-msg");
        const perfDesc = document.getElementById("quiz-perf-desc");

        if (percent >= 80) {
            perfMsg.textContent = "🏆 Master coder in the making!";
            perfDesc.textContent = `Excellent job! You've mastered software classifications, compilation flows, timeline evolution, JVM mechanics, and OOP paradigms. You are ready to start coding!`;
            triggerConfetti();
        } else if (percent >= 50) {
            perfMsg.textContent = "👍 Good effort! Keep practicing.";
            perfDesc.textContent = `You got ${quizScore} out of ${shuffledQuestions.length} correct. Go back and review the diagrams, analogies, or compilers visualizer to secure a perfect score!`;
        } else {
            perfMsg.textContent = "📚 Keep learning! Try again.";
            perfDesc.textContent = `Programming concepts can be tricky at first. Re-read the household analogies, timeline cards, and try the quiz again to boost your confidence.`;
        }

        // Auto mark quiz section complete in user progress
        userProgress["quiz"] = true;
        localStorage.setItem("learningProgress", JSON.stringify(userProgress));
        const quizProgressBtn = document.querySelector(".mark-complete-btn[data-section='quiz']");
        if (quizProgressBtn) markSectionButtonComplete(quizProgressBtn);
        updateOverallProgress();
    }

    if (restartQuizBtn) {
        restartQuizBtn.addEventListener("click", () => {
            quizResultsArea.style.display = "none";
            quizSetupArea.style.display = "block";
        });
    }

    // -----------------------------------------------------------------
    // 13. Confetti Animation Engine (HTML5 Canvas Particles)
    // -----------------------------------------------------------------
    const canvas = document.getElementById("confetti-canvas");
    let ctx = null;
    let confettiActive = false;
    let confettiParticles = [];
    const colors = ["#6366f1", "#06b6d4", "#10b981", "#eab308", "#ec4899", "#a855f7"];

    if (canvas) {
        ctx = canvas.getContext("2d");
    }

    function triggerConfetti() {
        if (!canvas || !ctx) return;
        canvas.style.display = "block";
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        confettiActive = true;
        confettiParticles = [];

        // Generate particles
        for (let i = 0; i < 150; i++) {
            confettiParticles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                r: Math.random() * 6 + 4,
                d: Math.random() * canvas.height,
                color: colors[Math.floor(Math.random() * colors.length)],
                tilt: Math.random() * 10 - 5,
                tiltAngleIncremental: Math.random() * 0.07 + 0.02,
                tiltAngle: 0
            });
        }

        requestAnimationFrame(updateConfetti);
        
        // Stop confetti after 5 seconds
        setTimeout(() => {
            confettiActive = false;
            setTimeout(() => {
                canvas.style.display = "none";
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }, 2000);
        }, 5000);
    }

    function updateConfetti() {
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let activeCount = 0;
        for (let i = 0; i < confettiParticles.length; i++) {
            const p = confettiParticles[i];
            
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
            p.x += Math.sin(p.tiltAngle);
            p.tilt = Math.sin(p.tiltAngle - i / 3) * 15;

            if (p.y < canvas.height) activeCount++;

            // Draw particle
            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
            ctx.stroke();

            // Loop back to top
            if (p.y > canvas.height && confettiActive) {
                p.x = Math.random() * canvas.width;
                p.y = -20;
                p.tilt = Math.random() * 10 - 5;
            }
        }

        if (confettiActive || activeCount > 0) {
            requestAnimationFrame(updateConfetti);
        }
    }

    window.addEventListener("resize", () => {
        if (canvas && canvas.style.display === "block") {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });

    // -----------------------------------------------------------------
    // 14. Scroll Reveals & Back-to-Top Button
    // -----------------------------------------------------------------
    const backToTopBtn = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Scroll reveal observer
    const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(r => revealObserver.observe(r));

    // Initialize progress on load
    updateOverallProgress();
});
