import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, Circle, Clock, Calendar, ChevronDown, ChevronUp, 
  BookOpen, Calculator, Code, Globe, GraduationCap, Zap, 
  AlertCircle, Trophy, FileText, ListTodo
} from 'lucide-react';

const subjects = [
  {
    id: 'chinese',
    title: '语文 (Chinese)',
    icon: <BookOpen className="w-5 h-5" />,
    color: 'bg-red-50 text-red-600 border-red-200',
    progressColor: 'bg-red-500',
    estimatedTime: '3小时',
    deadline: '开学第一天',
    tasks: [
      { id: 'c1', text: '阅读狄更斯的《大卫·科波菲尔》' },
      { id: 'c2', text: '准备A4纸，规划阅读小报版面' },
      { id: 'c3', text: '撰写/手绘作品介绍部分' },
      { id: 'c4', text: '撰写/手绘阅读感悟与笔记部分' },
      { id: 'c5', text: '完成小报整体美化与检查（完全手写/手绘）' },
    ]
  },
  {
    id: 'sat',
    title: '综合英语 SAT (SAT-2)',
    icon: <Globe className="w-5 h-5" />,
    color: 'bg-blue-50 text-blue-600 border-blue-200',
    progressColor: 'bg-blue-500',
    estimatedTime: '4.5小时',
    deadline: '2月27日 22:00',
    tasks: [
      { id: 's1', text: '完成 SAT 模考题 1 (Reading & Writing)' },
      { id: 's2', text: '完成 SAT 模考题 1 (Math)' },
      { id: 's3', text: '整理模考 1 阅读的关键词/生词' },
      { id: 's4', text: '完成 SAT 模考题 2 (Reading & Writing)' },
      { id: 's5', text: '完成 SAT 模考题 2 (Math)' },
      { id: 's6', text: '整理模考 2 阅读的关键词/生词' },
      { id: 's7', text: '制作并提交 Excel 版词汇笔记' },
    ]
  },
  {
    id: 'macro',
    title: 'AP 宏观经济学',
    icon: <FileText className="w-5 h-5" />,
    color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    progressColor: 'bg-emerald-500',
    estimatedTime: '8小时',
    deadline: '开学第一天',
    tasks: [
      { id: 'm1', text: '选择阅读《行为》或《助推》' },
      { id: 'm2', text: '完成手写读书笔记' },
      { id: 'm3', text: '完成巴朗书后所有习题（纸质版）' },
      { id: 'm4', text: '制定并完成三周复习表' },
      { id: 'm5', text: '整理错题总结' },
    ]
  },
  {
    id: 'physics',
    title: 'AP 物理 C-电磁',
    icon: <Zap className="w-5 h-5" />,
    color: 'bg-amber-50 text-amber-600 border-amber-200',
    progressColor: 'bg-amber-500',
    estimatedTime: '约9小时',
    deadline: '开学第一天',
    tasks: [
      { id: 'p1', text: '完成 Unit 8-12 Progress Check 的 20 道 FRQ（手写到作业本，不可照抄）' },
      { id: 'p2', text: '制作 Unit 8 详细思维导图' },
      { id: 'p3', text: '制作 Unit 9 详细思维导图' },
      { id: 'p4', text: '制作 Unit 12 详细思维导图' },
      { id: 'p5', text: '复习典型例题' },
    ]
  },
  {
    id: 'calc',
    title: 'AP 微积分 BC',
    icon: <Calculator className="w-5 h-5" />,
    color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    progressColor: 'bg-indigo-500',
    estimatedTime: '10.2小时 (建议每天30分钟)',
    deadline: '开学第一天',
    tasks: [
      { id: 'ca1', text: '完成 62 道选择题' },
      { id: 'ca2', text: '手写梳理公式+知识点：微分' },
      { id: 'ca3', text: '手写梳理公式+知识点：微分应用' },
      { id: 'ca4', text: '手写梳理公式+知识点：积分' },
      { id: 'ca5', text: '手写梳理公式+知识点：积分应用' },
      { id: 'ca6', text: '手写梳理公式+知识点：级数' },
    ]
  },
  {
    id: 'cs',
    title: 'AP 计算机科学 A (CSA)',
    icon: <Code className="w-5 h-5" />,
    color: 'bg-cyan-50 text-cyan-600 border-cyan-200',
    progressColor: 'bg-cyan-500',
    estimatedTime: '9.1小时 (建议每天36分钟)',
    deadline: '开学第一天',
    tasks: [
      { id: 'cs1', text: '完成 Unit 1 MCQ 所有题目（PDF需留痕）' },
      { id: 'cs2', text: '完成 Unit 2 MCQ 所有题目（PDF需留痕）' },
    ]
  },
  {
    id: 'college',
    title: '升学指导',
    icon: <GraduationCap className="w-5 h-5" />,
    color: 'bg-purple-50 text-purple-600 border-purple-200',
    progressColor: 'bg-purple-500',
    estimatedTime: '1.5-2小时',
    deadline: '2月28日',
    tasks: [
      { id: 'co1', text: '确定任务选项（视频或简历二选一）' },
      { id: 'co2', text: '选项一：拍摄2分钟内个人介绍短视频（英文+字幕，MP4）' },
      { id: 'co3', text: '选项二：完成英文简历初稿（PDF，1页）' },
      { id: 'co4', text: '提交给升学老师' },
    ]
  }
];

const importantDates = [
  { date: '2月27日 22:00', event: 'SAT 英语作业截止', note: '提交模考答案及 Excel 词汇笔记' },
  { date: '2月28日', event: '升学指导作业截止', note: '提交个人视频或简历' },
  { date: '开学第一天', event: '常规作业检查', note: '提交语文/AP宏观/微积分等纸质笔记、小报、手写作业' },
];

const competitions = [
  { name: '欧几里得数学竞赛', deadline: '3月3日截止报名' },
  { name: 'PhysicsBowl', deadline: '3月6日截止报名' },
];

export default function App() {
  const [completedTasks, setCompletedTasks] = useState<string[]>(() => {
    const saved = localStorage.getItem('winter-homework-progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [expandedSubjects, setExpandedSubjects] = useState<string[]>(subjects.map(s => s.id));

  useEffect(() => {
    localStorage.setItem('winter-homework-progress', JSON.stringify(completedTasks));
  }, [completedTasks]);

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const toggleSubject = (subjectId: string) => {
    setExpandedSubjects(prev => 
      prev.includes(subjectId)
        ? prev.filter(id => id !== subjectId)
        : [...prev, subjectId]
    );
  };

  const totalTasks = subjects.reduce((acc, subject) => acc + subject.tasks.length, 0);
  const completedCount = completedTasks.length;
  const overallProgress = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ListTodo className="w-6 h-6 text-indigo-600" />
            <h1 className="text-xl font-bold tracking-tight">寒假作业清单</h1>
          </div>
          <div className="text-sm font-medium text-slate-500">
            2025-2026 学年高二
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Tasks */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Overall Progress */}
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  总进度
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  已完成 {completedCount} / {totalTasks} 个任务
                </p>
              </div>
              <div className="text-3xl font-bold text-indigo-600">
                {overallProgress}%
              </div>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
              <motion.div 
                className="bg-indigo-600 h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </section>

          {/* Subjects List */}
          <div className="space-y-4">
            {subjects.map((subject) => {
              const subjectTasks = subject.tasks;
              const subjectCompletedTasks = subjectTasks.filter(t => completedTasks.includes(t.id));
              const subjectProgress = subjectTasks.length === 0 ? 0 : Math.round((subjectCompletedTasks.length / subjectTasks.length) * 100);
              const isExpanded = expandedSubjects.includes(subject.id);

              return (
                <div key={subject.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  {/* Subject Header */}
                  <div 
                    className="p-5 cursor-pointer hover:bg-slate-50 transition-colors flex items-center justify-between"
                    onClick={() => toggleSubject(subject.id)}
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`p-3 rounded-xl ${subject.color}`}>
                        {subject.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{subject.title}</h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" /> {subject.estimatedTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" /> 截止: {subject.deadline}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 ml-4">
                      <div className="hidden sm:flex flex-col items-end">
                        <span className="text-sm font-medium">{subjectProgress}%</span>
                        <div className="w-20 bg-slate-100 rounded-full h-1.5 mt-1">
                          <div 
                            className={`h-full rounded-full ${subject.progressColor}`}
                            style={{ width: `${subjectProgress}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-slate-400">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </div>
                  </div>

                  {/* Tasks List */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-t border-slate-100"
                      >
                        <div className="p-2 bg-slate-50/50">
                          {subject.tasks.map((task) => {
                            const isCompleted = completedTasks.includes(task.id);
                            return (
                              <div 
                                key={task.id}
                                onClick={() => toggleTask(task.id)}
                                className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all hover:bg-white ${isCompleted ? 'opacity-60' : ''}`}
                              >
                                <button className="mt-0.5 flex-shrink-0 text-slate-400 hover:text-indigo-600 transition-colors focus:outline-none">
                                  {isCompleted ? (
                                    <CheckCircle2 className={`w-5 h-5 ${subject.color.split(' ')[1]}`} />
                                  ) : (
                                    <Circle className="w-5 h-5" />
                                  )}
                                </button>
                                <span className={`text-sm sm:text-base ${isCompleted ? 'line-through text-slate-500' : 'text-slate-700'}`}>
                                  {task.text}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Sidebar */}
        <div className="space-y-6">
          
          {/* Important Dates */}
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-rose-500" />
              重要时间点提醒
            </h2>
            <div className="space-y-4">
              {importantDates.map((item, idx) => (
                <div key={idx} className="relative pl-4 border-l-2 border-rose-200 pb-4 last:pb-0">
                  <div className="absolute w-2 h-2 bg-rose-500 rounded-full -left-[5px] top-1.5" />
                  <div className="font-medium text-slate-900">{item.event}</div>
                  <div className="text-sm text-rose-600 font-medium mt-0.5">{item.date}</div>
                  <div className="text-sm text-slate-500 mt-1">{item.note}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Competitions */}
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-amber-500" />
              备赛建议
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              你的课表显示你对理科和商科有侧重，寒假期间可以关注以下竞赛：
            </p>
            <div className="space-y-3">
              {competitions.map((comp, idx) => (
                <div key={idx} className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                  <div className="font-medium text-amber-900">{comp.name}</div>
                  <div className="text-sm text-amber-700 mt-1">{comp.deadline}</div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
