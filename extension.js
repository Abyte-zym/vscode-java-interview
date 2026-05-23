const vscode = require('vscode');

const QUESTIONS = [
  { q: "HashMap底层数据结构是什么？JDK 1.8做了什么优化？", a: "数组+链表+红黑树。链表长度>8且数组长度≥64时树化，<6时退化为链表。引入红黑树将最坏O(n)优化到O(logn)。" },
  { q: "ConcurrentHashMap如何保证线程安全？", a: "JDK7使用Segment分段锁；JDK8改用CAS+synchronized锁链表头节点，锁粒度更细，并发度更高。" },
  { q: "Spring Bean生命周期？", a: "实例化→属性注入→Aware接口→BeanPostProcessor前置→init-method→BeanPostProcessor后置→使用→destroy。" },
  { q: "Redis缓存穿透、击穿、雪崩区别及解决方案？", a: "穿透：查不存在的数据→布隆过滤器+空值缓存。击穿：热点key过期→互斥锁+逻辑过期。雪崩：大量key同时过期→TTL随机化+多级缓存。" },
  { q: "MySQL索引失效的常见场景？", a: "①最左前缀不匹配 ②范围查询右边列失效 ③LIKE '%xx' ④函数操作列 ⑤隐式类型转换 ⑥OR非索引列。" },
  { q: "synchronized锁升级过程？", a: "无锁→偏向锁(记录线程ID)→轻量级锁(CAS自旋)→重量级锁(内核态mutex)。JDK15后默认关闭偏向锁。" },
  { q: "Spring Boot自动配置原理？", a: "@SpringBootApplication→@EnableAutoConfiguration→AutoConfigurationImportSelector→加载spring.factories→@Conditional按条件装配Bean。" },
  { q: "RocketMQ如何保证消息不丢失？", a: "生产端：同步发送+重试+事务消息。Broker端：同步刷盘+主从复制。消费端：手动ACK+消费完再确认+幂等去重。" },
  { q: "JVM内存模型（JMM）核心是什么？", a: "主内存+工作内存模型。volatile保证可见性和禁止重排序，synchronized保证原子性+可见性+有序性。happens-before原则。" },
  { q: "什么是RAG？核心流程是怎样的？", a: "检索增强生成。①文档切片→向量化存储 ②用户提问→向量检索Top-K文档 ③文档+问题→拼成Prompt→LLM生成答案。解决大模型幻觉和知识时效性问题。" }
];

function activate(context) {
  const showOnStartup = vscode.workspace.getConfiguration('javaInterview').get('showOnStartup', true);
  if (showOnStartup) { showRandomQuestion(); }
  
  context.subscriptions.push(
    vscode.commands.registerCommand('javaInterview.showQuestion', showRandomQuestion)
  );
}

function showRandomQuestion() {
  const { q, a } = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
  vscode.window.showInformationMessage(`☕ Java面试：${q}`, '查看答案', '更多面试题')
    .then(choice => {
      if (choice === '查看答案') { vscode.window.showInformationMessage(`📝 答案：${a}`, '下一题', '弹药库').then(c => { if (c==='下一题') showRandomQuestion(); if (c==='弹药库') vscode.env.openExternal(vscode.Uri.parse('https://Abyte-zym.github.io/arsenal/')); }); }
      if (choice === '更多面试题') { vscode.env.openExternal(vscode.Uri.parse('https://Abyte-zym.github.io/arsenal/shop.html')); }
    });
}

function deactivate() {}
module.exports = { activate, deactivate };
