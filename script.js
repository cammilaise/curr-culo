// Sandbox de Código
class CodeSandbox {
    constructor() {
        this.currentLanguage = 'python';
        this.codeExamples = {
            python: {
                fibonacci: `def calcular_fibonacci(n):
    """Calcula a sequência de Fibonacci"""
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    elif n == 2:
        return [0, 1]
    
    seq = [0, 1]
    for i in range(2, n):
        seq.append(seq[-1] + seq[-2])
    return seq

# Exemplo de uso
print("=== SEQUÊNCIA DE FIBONACCI ===")
fib = calcular_fibonacci(15)
print(f"Primeiros 15 termos: {fib}")
print(f"\\nSoma dos termos: {sum(fib)}")
print(f"Média: {sum(fib) / len(fib):.2f}")`,

                calculadora: `class Calculadora:
    def __init__(self):
        self.historico = []
    
    def somar(self, a, b):
        resultado = a + b
        self.historico.append(f"{a} + {b} = {resultado}")
        return resultado
    
    def subtrair(self, a, b):
        resultado = a - b
        self.historico.append(f"{a} - {b} = {resultado}")
        return resultado
    
    def multiplicar(self, a, b):
        resultado = a * b
        self.historico.append(f"{a} * {b} = {resultado}")
        return resultado
    
    def dividir(self, a, b):
        if b == 0:
            return "Erro: divisão por zero"
        resultado = a / b
        self.historico.append(f"{a} / {b} = {resultado:.2f}")
        return resultado
    
    def mostrar_historico(self):
        if not self.historico:
            print("Histórico vazio")
        else:
            print("Histórico de operações:")
            for op in self.historico:
                print(f"  • {op}")

# Usando a calculadora
print("=== CALCULADORA PYTHON ===")
calc = Calculadora()
print(f"15 + 7 = {calc.somar(15, 7)}")
print(f"15 - 7 = {calc.subtrair(15, 7)}")
print(f"15 * 7 = {calc.multiplicar(15, 7)}")
print(f"15 / 7 = {calc.dividir(15, 7)}")
print()
calc.mostrar_historico()`,

                lista: `# Manipulação avançada de listas
print("=== MANIPULAÇÃO DE LISTAS ===")

# Criando listas
numeros = list(range(1, 11))
print(f"Lista original: {numeros}")

# Filtragem
pares = [x for x in numeros if x % 2 == 0]
impares = [x for x in numeros if x % 2 != 0]
print(f"\\nNúmeros pares: {pares}")
print(f"Números ímpares: {impares}")

# Transformação
quadrados = [x**2 for x in numeros]
print(f"\\nQuadrados: {quadrados}")

# Operações estatísticas
print(f"\\nEstatísticas:")
print(f"  Soma: {sum(numeros)}")
print(f"  Média: {sum(numeros) / len(numeros):.2f}")
print(f"  Maior: {max(numeros)}")
print(f"  Menor: {min(numeros)}")

# Ordenação
print(f"\\nOrdenação:")
print(f"  Crescente: {sorted(numeros)}")
print(f"  Decrescente: {sorted(numeros, reverse=True)}")`,

                dicionario: `# Trabalhando com dicionários
print("=== DICIONÁRIOS EM PYTHON ===")

# Criando um dicionário de aluno
aluno = {
    "nome": "Camila",
    "idade": 20,
    "curso": "Informática",
    "notas": [8.5, 9.0, 7.5],
    "skills": ["Python", "HTML", "CSS", "JavaScript", "SQL"]
}

print("Informações do aluno:")
for chave, valor in aluno.items():
    if isinstance(valor, list):
        print(f"{chave}: {', '.join(map(str, valor))}")
    else:
        print(f"{chave}: {valor}")

# Acessando valores
print(f"\\nNome: {aluno['nome']}")
print(f"Média: {sum(aluno['notas']) / len(aluno['notas']):.2f}")

# Adicionando nova informação
aluno["status"] = "Ativo"
print(f"\\nStatus atualizado: {aluno['status']}")`
            },
            javascript: {
                exemplo1: `// Exemplo JavaScript
console.log("=== JAVASCRIPT SANDBOX ===");

// Funções modernas
const soma = (a, b) => a + b;
const multiplica = (a, b) => a * b;

console.log("Operações matemáticas:");
console.log(\`15 + 7 = \${soma(15, 7)}\`);
console.log(\`15 * 7 = \${multiplica(15, 7)}\`);

// Trabalhando com arrays
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("\\nArray original:", numeros);

// Filter, map, reduce
const pares = numeros.filter(n => n % 2 === 0);
const quadrados = numeros.map(n => n * n);
const somaTotal = numeros.reduce((acc, n) => acc + n, 0);

console.log("Números pares:", pares);
console.log("Quadrados:", quadrados);
console.log("Soma total:", somaTotal);
console.log("Média:", somaTotal / numeros.length);

// Objetos e destructuring
const pessoa = {
    nome: "Camila",
    idade: 20,
    skills: ["JavaScript", "Python", "HTML", "CSS", "SQL"]
};

const { nome, idade } = pessoa;
console.log(\`\\n\${nome}, \${idade} anos\`);
console.log("Skills:", pessoa.skills.join(", "));`
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateFilename();
    }
    
    setupEventListeners() {
        // Tabs de linguagem
        document.querySelectorAll('.lang-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                // Remover classe active de todas as tabs
                document.querySelectorAll('.lang-tab').forEach(t => {
                    t.classList.remove('active');
                });
                
                // Adicionar classe active à tab clicada
                tab.classList.add('active');
                
                // Atualizar linguagem
                this.currentLanguage = tab.dataset.lang;
                this.updateFilename();
                
                // Carregar exemplo padrão
                this.loadDefaultExample();
            });
        });
        
        // Botão Executar
        document.getElementById('runCode').addEventListener('click', () => {
            this.executeCode();
        });
        
        // Botão Limpar
        document.getElementById('clearCode').addEventListener('click', () => {
            this.clearOutput();
        });
        
        // Botões de exemplo
        document.querySelectorAll('.example-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const example = btn.dataset.example;
                this.loadExample(example);
            });
        });
        
        // Permitir tab no textarea
        const codeInput = document.getElementById('codeInput');
        codeInput.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = codeInput.selectionStart;
                const end = codeInput.selectionEnd;
                
                // Inserir 4 espaços (tab)
                codeInput.value = codeInput.value.substring(0, start) + 
                                  '    ' + 
                                  codeInput.value.substring(end);
                
                // Mover cursor
                codeInput.selectionStart = codeInput.selectionEnd = start + 4;
            }
        });
    }
    
    updateFilename() {
        const filename = document.getElementById('filename');
        if (this.currentLanguage === 'python') {
            filename.textContent = 'script.py';
        } else {
            filename.textContent = 'script.js';
        }
    }
    
    loadDefaultExample() {
        const codeInput = document.getElementById('codeInput');
        if (this.currentLanguage === 'python') {
            codeInput.value = `# Bem-vindo ao Sandbox de Código
# Experimente modificar este código e clique em Executar

def calcular_fibonacci(n):
    """Calcula a sequência de Fibonacci"""
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    elif n == 2:
        return [0, 1]
    
    seq = [0, 1]
    for i in range(2, n):
        seq.append(seq[-1] + seq[-2])
    return seq

# Exemplo de uso
print("=== SEQUÊNCIA DE FIBONACCI ===")
fib = calcular_fibonacci(10)
print(f"Primeiros 10 termos: {fib}")

# Operações matemáticas
print("\\n=== OPERAÇÕES MATEMÁTICAS ===")
a, b = 15, 7
print(f"{a} + {b} = {a + b}")
print(f"{a} * {b} = {a * b}")

# Trabalhando com listas
lista = [1, 2, 3, 4, 5]
print(f"\\n=== MANIPULAÇÃO DE LISTAS ===")
print(f"Lista original: {lista}")
print(f"Soma: {sum(lista)}")
print(f"Média: {sum(lista) / len(lista):.2f}")`;
        } else {
            codeInput.value = `// Bem-vindo ao Sandbox JavaScript
// Experimente modificar este código e clique em Executar

console.log("=== JAVASCRIPT SANDBOX ===");

// Funções modernas
const soma = (a, b) => a + b;
const multiplica = (a, b) => a * b;

console.log("Operações matemáticas:");
console.log(\`15 + 7 = \${soma(15, 7)}\`);
console.log(\`15 * 7 = \${multiplica(15, 7)}\`);

// Trabalhando com arrays
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("\\nArray original:", numeros);

// Filter, map, reduce
const pares = numeros.filter(n => n % 2 === 0);
const quadrados = numeros.map(n => n * n);
const somaTotal = numeros.reduce((acc, n) => acc + n, 0);

console.log("Números pares:", pares);
console.log("Quadrados:", quadrados);
console.log("Soma total:", somaTotal);
console.log("Média:", somaTotal / numeros.length);`;
        }
    }
    
    loadExample(exampleName) {
        const codeInput = document.getElementById('codeInput');
        
        if (this.codeExamples[this.currentLanguage] && 
            this.codeExamples[this.currentLanguage][exampleName]) {
            codeInput.value = this.codeExamples[this.currentLanguage][exampleName];
            this.executeCode(); // Executar automaticamente
        }
    }
    
    executeCode() {
        const code = document.getElementById('codeInput').value;
        const outputElement = document.getElementById('codeOutput');
        
        if (!code.trim()) {
            this.showOutput('Digite algum código para executar.', 'info');
            return;
        }
        
        // Mostrar loading
        this.showOutput('Executando código...', 'loading');
        
        // Executar com timeout para não travar a UI
        setTimeout(() => {
            if (this.currentLanguage === 'python') {
                this.executePython(code);
            } else {
                this.executeJavaScript(code);
            }
        }, 300);
    }
    
    executePython(code) {
        const outputElement = document.getElementById('codeOutput');
        
        try {
            // Simular execução Python com JavaScript
            const result = this.simulatePythonExecution(code);
            
            if (result.success) {
                this.showOutput(result.output, 'success');
            } else {
                this.showOutput(`Erro: ${result.error}`, 'error');
            }
        } catch (error) {
            this.showOutput(`Erro na execução: ${error.message}`, 'error');
        }
    }
    
    simulatePythonExecution(code) {
        const output = [];
        
        // Funções Python básicas simuladas
        const pythonEnv = {
            print: (...args) => {
                output.push(args.map(arg => {
                    if (Array.isArray(arg)) return `[${arg.join(', ')}]`;
                    if (typeof arg === 'number') {
                        // Formatar números decimais
                        return arg % 1 === 0 ? arg.toString() : arg.toFixed(2);
                    }
                    return String(arg);
                }).join(' '));
            },
            
            sum: (arr) => {
                return arr.reduce((a, b) => a + b, 0);
            },
            
            len: (obj) => {
                if (Array.isArray(obj) || typeof obj === 'string') {
                    return obj.length;
                }
                return Object.keys(obj).length;
            },
            
            range: (start, end, step = 1) => {
                const result = [];
                if (end === undefined) {
                    end = start;
                    start = 0;
                }
                for (let i = start; i < end; i += step) {
                    result.push(i);
                }
                return result;
            }
        };
        
        try {
            // Extrair código entre aspas triplas
            const cleanCode = code.replace(/'''[\s\S]*?'''|"""[\s\S]*?"""/g, '');
            
            // Executar linhas simples
            const lines = cleanCode.split('\n');
            for (const line of lines) {
                const trimmed = line.trim();
                
                if (!trimmed || trimmed.startsWith('#')) continue;
                
                // Simular prints
                if (trimmed.startsWith('print(')) {
                    const match = trimmed.match(/print\((.*)\)/);
                    if (match) {
                        try {
                            const expression = match[1];
                            // Avaliar expressão simples
                            const value = eval(expression);
                            pythonEnv.print(value);
                        } catch (e) {
                            // Se falhar, mostrar texto literal
                            pythonEnv.print(match[1].replace(/['"]/g, ''));
                        }
                    }
                }
            }
            
            return { success: true, output: output };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
    
    executeJavaScript(code) {
        const outputElement = document.getElementById('codeOutput');
        
        try {
            // Capturar console.log
            const originalConsoleLog = console.log;
            const output = [];
            
            console.log = (...args) => {
                output.push(args.map(arg => {
                    if (Array.isArray(arg)) return JSON.stringify(arg);
                    return String(arg);
                }).join(' '));
                originalConsoleLog.apply(console, args);
            };
            
            // Executar código JavaScript
            eval(code);
            
            console.log = originalConsoleLog;
            
            this.showOutput(output.join('\n'), 'success');
        } catch (error) {
            this.showOutput(`Erro JavaScript: ${error.message}`, 'error');
        }
    }
    
    showOutput(message, type = 'info') {
        const outputElement = document.getElementById('codeOutput');
        
        let outputHTML = '';
        
        if (type === 'loading') {
            outputHTML = `
                <div class="loading-output">
                    <i class="fas fa-spinner fa-spin"></i>
                    <span>${message}</span>
                </div>
            `;
        } else if (type === 'error') {
            outputHTML = `
                <div class="error-output">
                    <i class="fas fa-exclamation-circle"></i>
                    <span>${message}</span>
                </div>
            `;
        } else if (type === 'success') {
            if (Array.isArray(message)) {
                message = message.join('\n');
            }
            outputHTML = `<pre>${message}</pre>`;
        } else {
            outputHTML = `<div class="info-output">${message}</div>`;
        }
        
        // Adicionar timestamp
        const timestamp = new Date().toLocaleTimeString();
        outputHTML += `<div class="timestamp">Executado às ${timestamp}</div>`;
        
        outputElement.innerHTML = outputHTML;
        outputElement.scrollTop = outputElement.scrollHeight;
    }
    
    clearOutput() {
        const outputElement = document.getElementById('codeOutput');
        outputElement.innerHTML = `
            <div class="output-placeholder">
                <p>Console limpo</p>
                <p>Execute um código para ver a saída aqui</p>
            </div>
        `;
    }
}

// Calculadora Interativa (manter a mesma da versão anterior)
class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.currentInput = '0';
        this.previousInput = null;
        this.operation = null;
        this.waitingForNewInput = false;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateDisplay();
    }
    
    setupEventListeners() {
        // Botões numéricos
        document.querySelectorAll('.number').forEach(button => {
            button.addEventListener('click', () => {
                this.inputNumber(button.dataset.number);
            });
        });
        
        // Botões de operação
        document.querySelectorAll('.operator').forEach(button => {
            button.addEventListener('click', () => {
                const action = button.dataset.action;
                this.handleOperator(action);
            });
        });
        
        // Teclado
        document.addEventListener('keydown', (e) => {
            this.handleKeyboard(e);
        });
    }
    
    inputNumber(number) {
        if (this.waitingForNewInput) {
            this.currentInput = number;
            this.waitingForNewInput = false;
        } else {
            this.currentInput = this.currentInput === '0' ? number : this.currentInput + number;
        }
        this.updateDisplay();
    }
    
    handleOperator(action) {
        switch (action) {
            case 'clear':
                this.clear();
                break;
            case 'backspace':
                this.backspace();
                break;
            case 'percent':
                this.percent();
                break;
            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                this.setOperation(action);
                break;
            case 'decimal':
                this.inputDecimal();
                break;
            case 'equals':
                this.calculate();
                break;
        }
    }
    
    clear() {
        this.currentInput = '0';
        this.previousInput = null;
        this.operation = null;
        this.waitingForNewInput = false;
        this.updateDisplay();
    }
    
    backspace() {
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
        }
        this.updateDisplay();
    }
    
    percent() {
        const value = parseFloat(this.currentInput);
        this.currentInput = (value / 100).toString();
        this.updateDisplay();
    }
    
    setOperation(op) {
        if (this.operation !== null) {
            this.calculate();
        }
        this.previousInput = this.currentInput;
        this.operation = op;
        this.waitingForNewInput = true;
    }
    
    inputDecimal() {
        if (this.waitingForNewInput) {
            this.currentInput = '0.';
            this.waitingForNewInput = false;
        } else if (!this.currentInput.includes('.')) {
            this.currentInput += '.';
        }
        this.updateDisplay();
    }
    
    calculate() {
        if (this.previousInput === null || this.operation === null) {
            return;
        }
        
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        let result;
        
        switch (this.operation) {
            case 'add':
                result = prev + current;
                break;
            case 'subtract':
                result = prev - current;
                break;
            case 'multiply':
                result = prev * current;
                break;
            case 'divide':
                if (current === 0) {
                    result = 'Erro: Divisão por zero';
                } else {
                    result = prev / current;
                }
                break;
            default:
                return;
        }
        
        // Formatar resultado
        if (typeof result === 'number') {
            if (Number.isInteger(result)) {
                this.currentInput = result.toString();
            } else {
                // Limitar casas decimais
                this.currentInput = parseFloat(result.toFixed(10)).toString();
            }
        } else {
            this.currentInput = result;
        }
        
        this.operation = null;
        this.previousInput = null;
        this.waitingForNewInput = true;
        this.updateDisplay();
    }
    
    updateDisplay() {
        // Formatar número para melhor visualização
        let displayValue = this.currentInput;
        
        if (typeof displayValue === 'string' && displayValue !== 'Erro: Divisão por zero') {
            // Adicionar separador de milhar
            const parts = displayValue.split('.');
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            displayValue = parts.join(',');
        }
        
        this.display.textContent = displayValue;
        
        // Adicionar animação
        this.display.style.transform = 'scale(1.05)';
        setTimeout(() => {
            this.display.style.transform = 'scale(1)';
        }, 150);
    }
    
    handleKeyboard(e) {
        e.preventDefault();
        
        // Impedir que a tecla seja processada pelo navegador
        if (!isNaN(e.key) || e.key === '.') {
            this.inputNumber(e.key);
        } else if (e.key === '+') {
            this.setOperation('add');
        } else if (e.key === '-') {
            this.setOperation('subtract');
        } else if (e.key === '*') {
            this.setOperation('multiply');
        } else if (e.key === '/') {
            this.setOperation('divide');
        } else if (e.key === 'Enter' || e.key === '=') {
            this.calculate();
        } else if (e.key === 'Escape' || e.key === 'Delete') {
            this.clear();
        } else if (e.key === 'Backspace') {
            this.backspace();
        } else if (e.key === '%') {
            this.percent();
        }
    }
}

// Sistema Principal
class PortfolioApp {
    constructor() {
        this.codeSandbox = new CodeSandbox();
        this.calculator = new Calculator();
        this.init();
    }
    
    init() {
        this.setupAnimations();
        this.setupForm();
        this.setupSmoothScrolling();
    }
    
    setupAnimations() {
        // Animar barras de habilidade quando visíveis
        const skillBars = document.querySelectorAll('.skill-level');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillLevel = entry.target;
                    const level = skillLevel.dataset.level;
                    
                    // Animar a barra
                    setTimeout(() => {
                        skillLevel.style.width = `${level}%`;
                    }, 300);
                    
                    observer.unobserve(skillLevel);
                }
            });
        }, { threshold: 0.5 });
        
        skillBars.forEach(bar => observer.observe(bar));
    }
    
    setupForm() {
        const form = document.getElementById('contactForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Validação simples
                const inputs = form.querySelectorAll('input, textarea');
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        isValid = false;
                        input.style.borderColor = '#ff4757';
                    } else {
                        input.style.borderColor = '';
                    }
                });
                
                if (isValid) {
                    // Simular envio
                    const submitBtn = form.querySelector('button[type="submit"]');
                    const originalText = submitBtn.innerHTML;
                    
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                    submitBtn.disabled = true;
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = '<i class="fas fa-check"></i> Enviado!';
                        submitBtn.style.backgroundColor = '#2ed573';
                        
                        // Resetar formulário
                        setTimeout(() => {
                            form.reset();
                            submitBtn.innerHTML = originalText;
                            submitBtn.style.backgroundColor = '';
                            submitBtn.disabled = false;
                            
                            // Mostrar mensagem de sucesso
                            alert('Mensagem enviada com sucesso! Entrarei em contato em breve.');
                        }, 2000);
                    }, 1500);
                }
            });
        }
    }
    
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
    
    // Adicionar estilos dinâmicos
    const style = document.createElement('style');
    style.textContent = `
        .loading-output, .error-output, .info-output {
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .loading-output {
            background: #ffeaa7;
            color: #2d3436;
        }
        
        .error-output {
            background: #ff7675;
            color: white;
        }
        
        .info-output {
            background: #74b9ff;
            color: white;
        }
        
        .timestamp {
            margin-top: 20px;
            padding-top: 12px;
            border-top: 1px solid #e0e0e0;
            color: #666;
            font-size: 0.85rem;
            text-align: right;
        }
        
        pre {
            white-space: pre-wrap;
            word-wrap: break-word;
            font-family: 'JetBrains Mono', monospace;
            font-size: 14px;
            line-height: 1.5;
            margin: 0;
        }
    `;
    document.head.appendChild(style);
    
    console.log('Portfólio da Camila carregado com sucesso!');
    console.log('Sandbox de código e calculadora funcionando.');
});