/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Layers, 
  Database, 
  Zap, 
  ShieldCheck, 
  Network, 
  Code2, 
  ChevronRight, 
  ChevronLeft,
  Search,
  Activity,
  Server,
  Terminal,
  Menu,
  X,
  Cpu,
  RefreshCw,
  GitBranch,
  Eye,
  Box,
  Share2,
  Square,
  Layout,
  Globe,
  Infinity,
  Compass,
  ClipboardList,
  Monitor,
  Scale,
  Cloud,
  Eye as EyeIcon,
  ArrowRightLeft,
  HardDrive,
  Printer,
  Download,
  ArrowRight,
  Users,
  TrendingUp,
  Lock,
  Bot,
  Accessibility,
  ListChecks,
  Clock,
  CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { cn } from './lib/utils';

// --- Types ---

interface Chapter {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

// --- Components ---

const InfoCard = ({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-white border border-zinc-200 p-6 rounded-xl shadow-sm", className)}>
    <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-500 mb-4 italic">{title}</h3>
    {children}
  </div>
);

const DiagramContainer = ({ children, caption }: { children: React.ReactNode; caption?: string }) => (
  <div className="my-8 flex flex-col items-center">
    <div className="w-full max-w-3xl bg-zinc-50 border border-zinc-200 rounded-2xl p-8 flex justify-center items-center min-h-[350px]">
      {children}
    </div>
    {caption && <p className="mt-4 text-sm text-zinc-500 italic font-serif text-center max-w-xl">{caption}</p>}
  </div>
);

const TheorySection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="space-y-4 mb-12">
    <h3 className="text-2xl font-sans font-bold tracking-tight border-b border-zinc-200 pb-2">{title}</h3>
    <div className="prose prose-zinc max-w-none text-zinc-700 leading-relaxed">
      {children}
    </div>
  </div>
);

// --- Chapters Content ---

const IntroChapter = () => (
  <div className="space-y-8">
    <div className="max-w-3xl">
      <h1 className="text-7xl font-sans font-bold tracking-tighter mb-6">The Engineering Manifesto</h1>
      <p className="text-2xl text-zinc-600 leading-relaxed font-serif italic">
        "The role of a developer or engineering manager is to know what to do and how to do it, not just to write code."
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Strategic Vision">
        <p className="text-zinc-700 leading-relaxed">
          Engineering leadership is the art of navigating <strong>Trade-offs</strong>. 
          Every technical decision is a business decision in disguise. We must validate tools not just for their 
          capabilities, but for their impact on hiring, maintenance, and long-term scalability.
        </p>
      </InfoCard>
      <InfoCard title="The Greenfield/Brownfield Duality">
        <p className="text-zinc-700 leading-relaxed">
          Whether you are building the "Influencer App" from scratch or migrating a legacy "Shopify Store," 
          the principles of risk assessment remain the same. We use <strong>Risk Tables</strong> and 
          <strong>Point Systems</strong> to move from subjective opinions to objective architecture.
        </p>
      </InfoCard>
    </div>

    <TheorySection title="The 'Reasonable Decision' Philosophy">
      <p>
        In architecture, there is rarely a "perfect" decision. There is only the <strong>most reasonable decision</strong> given the current constraints (time, budget, team skill, market maturity).
      </p>
      <p>
        A senior architect's value lies in their ability to justify <em>why</em> a specific path was taken, documenting the trade-offs and the risks accepted.
      </p>
    </TheorySection>
  </div>
);

const GreenfieldBrownfieldChapter = () => {
  const radarData = [
    { subject: 'Developer Exp', A: 90, B: 40, fullMark: 100 },
    { subject: 'Market Maturity', A: 60, B: 95, fullMark: 100 },
    { subject: 'Hiring Ease', A: 50, B: 90, fullMark: 100 },
    { subject: 'Migration Risk', A: 10, B: 85, fullMark: 100 },
    { subject: 'Innovation', A: 95, B: 20, fullMark: 100 },
  ];

  return (
    <div className="space-y-12">
      <h2 className="text-5xl font-sans font-bold tracking-tight">Project Context & Risk</h2>
      
      <TheorySection title="The Developer Experience (DX) vs. Market Maturity Matrix">
        <p>
          In a <strong>Greenfield</strong> project, the temptation is to choose the "coolest" tech. 
          However, we must balance <strong>Developer Experience</strong> (how fast/happy the team is) 
          with <strong>Market Maturity</strong> (how easy it is to find replacements).
        </p>
        <p>
          Example: <strong>Haskell</strong> might offer incredible DX for some, but its market maturity is low. 
          If your lead developer leaves, your project is at extreme risk. <strong>React</strong> or <strong>Node</strong> 
          offer a safer balance of high maturity and good DX.
        </p>
      </TheorySection>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <InfoCard title="Brownfield Realism">
            <p className="text-zinc-700">
              Brownfield projects are like changing a political system. Inertia is your biggest enemy. 
              The <strong>Cost of Migration</strong> often dictates that a sub-optimal solution is the 
              only viable one. Realism {">"} Idealism.
            </p>
          </InfoCard>
          <InfoCard title="Decision Variables">
            <ul className="text-sm space-y-2 text-zinc-600">
              <li>• <strong>Budget:</strong> Can we afford the transition?</li>
              <li>• <strong>Team Skills:</strong> Does the current team know the new stack?</li>
              <li>• <strong>Revenue Impact:</strong> Will the migration break the money-maker?</li>
            </ul>
          </InfoCard>
        </div>
        
        <div className="h-[400px] w-full bg-white rounded-2xl border border-zinc-200 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              <Radar name="Greenfield" dataKey="A" stroke="#141414" fill="#141414" fillOpacity={0.6} />
              <Radar name="Brownfield" dataKey="B" stroke="#888888" fill="#cccccc" fillOpacity={0.6} />
              <Legend />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <TheorySection title="The 'Reasonable Decision' Philosophy">
        <p>
          In architecture, there is rarely a "perfect" decision. There is only the <strong>most reasonable decision</strong> given the current constraints (time, budget, team skill, market maturity).
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <InfoCard title="Risk Tables">
            <p className="text-xs text-zinc-600 mb-4">We use point systems to move from subjective opinions to objective architecture.</p>
            <table className="w-full text-[10px] font-mono">
              <thead>
                <tr className="border-b border-zinc-200">
                  <th className="text-left py-2">Risk Factor</th>
                  <th className="text-right py-2">Points (1-10)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-100">
                  <td className="py-2">Team Skill Gap</td>
                  <td className="text-right py-2">8</td>
                </tr>
                <tr className="border-b border-zinc-100">
                  <td className="py-2">Market Scarcity</td>
                  <td className="text-right py-2">6</td>
                </tr>
                <tr className="border-b border-zinc-100">
                  <td className="py-2">Migration Complexity</td>
                  <td className="text-right py-2">9</td>
                </tr>
              </tbody>
            </table>
          </InfoCard>
          <InfoCard title="The Duality">
            <p className="text-zinc-700 leading-relaxed text-sm">
              Whether you are building the "Influencer App" from scratch or migrating a legacy "Shopify Store," 
              the principles of risk assessment remain the same. Realism must always trump idealism in a professional environment.
            </p>
          </InfoCard>
        </div>
      </TheorySection>
    </div>
  );
};

const DataStrategyChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Advanced Data Architecture</h2>
    
    <TheorySection title="Database Normalization & Denormalization">
      <p>
        <strong>Normalization</strong> is the process of organizing data in a database to reduce redundancy and improve data integrity. 
        <strong>Denormalization</strong> is the opposite: intentionally adding redundancy to improve read performance.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">1NF (First Normal Form)</p>
          <p className="text-[10px] text-zinc-500">Eliminate duplicate columns and ensure atomicity of values.</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">2NF (Second Normal Form)</p>
          <p className="text-[10px] text-zinc-500">Meet 1NF and ensure all non-key attributes depend on the entire primary key.</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">3NF (Third Normal Form)</p>
          <p className="text-[10px] text-zinc-500">Meet 2NF and ensure no transitive functional dependencies exist.</p>
        </div>
      </div>
      <p className="mt-6 text-sm text-zinc-700">
        When to <strong>Denormalize</strong>? When you have complex joins that slow down your most frequent read queries. For example, storing the <code>author_name</code> directly in the <code>posts</code> table to avoid a join with the <code>users</code> table.
      </p>
    </TheorySection>

    <TheorySection title="Indexing Strategy: The B-Tree & Multicolumn">
      <p>
        Databases use <strong>B-Trees</strong> (Balance Trees) for indexing. While Primary Keys and Foreign Keys 
        are indexed by default, your application logic often requires <strong>Multicolumn Indexes</strong>.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <InfoCard title="Index Maintenance">
          <p className="text-xs text-zinc-600">
            Every index speeds up <strong>READS</strong> but slows down <strong>WRITES</strong>. 
            The database must update the B-Tree every time a row is inserted or updated. 
            Over-indexing is a common performance killer.
          </p>
        </InfoCard>
        <InfoCard title="Composite Indexes">
          <p className="text-xs text-zinc-600">
            If you frequently query <code>WHERE status = 'active' AND created_at {">"} NOW()</code>, a single index 
            on <code>status</code> is insufficient. You need a composite index to avoid "Full Table Scans."
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Cold Storage & Data Archiving">
      <p>
        Not all data is created equal. Storing 10 years of logs in a high-performance SSD database is an <strong>economic failure</strong>.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Hot Storage</p>
          <p className="text-[10px] text-zinc-500">SSD-backed, high IOPS. For active user data and frequent queries.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Warm Storage</p>
          <p className="text-[10px] text-zinc-500">HDD or slower SSD. For data accessed occasionally (e.g., last month's orders).</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl bg-zinc-900 text-white">
          <p className="font-bold text-sm mb-1">Cold Storage</p>
          <p className="text-[10px] text-zinc-400">S3 Glacier / Archive. Extremely cheap, but slow to retrieve. For compliance and long-term logs.</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="NoSQL: Document vs. Key-Value vs. Graph">
      <p>
        NoSQL databases are non-tabular and store data differently than relational tables. They come in various types based on their data model.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1 italic uppercase tracking-tighter">Document (MongoDB)</p>
          <p className="text-[10px] text-zinc-500">Stores data in JSON-like documents. Flexible schema. Great for content management and catalogs.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1 italic uppercase tracking-tighter">Key-Value (Redis)</p>
          <p className="text-[10px] text-zinc-500">Simplest data model. Stores data as a collection of key-value pairs. Extremely fast. Used for caching and sessions.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1 italic uppercase tracking-tighter">Graph (Neo4j)</p>
          <p className="text-[10px] text-zinc-500">Focuses on the relationships between data points. Ideal for social networks, fraud detection, and recommendation engines.</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Wide-Column Stores: Cassandra & ScyllaDB">
      <p>
        Designed for massive amounts of data across many servers. They use a "column-oriented" approach, making them highly available and partition-tolerant.
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="SQL vs. ElasticSearch">
        <div className="space-y-4 text-sm">
          <p><strong>SQL (Postgres/MySQL):</strong> Excellent for relational integrity, but <code>LIKE %search%</code> queries are O(N) and slow.</p>
          <p><strong>ElasticSearch:</strong> Uses <strong>Inverted Indices</strong>. It breaks text into tokens, making "Full Text Search" O(1) or O(log N). Essential for e-commerce and discovery.</p>
        </div>
      </InfoCard>
      <InfoCard title="In-Memory Expiration">
        <p className="text-sm text-zinc-600 mb-4">
          Redis is not just a cache; it's a <strong>volatile data store</strong>. You must manage <strong>TTLs (Time To Live)</strong> 
          and understand eviction policies (LRU - Least Recently Used) to prevent memory exhaustion.
        </p>
      </InfoCard>
    </div>

    <TheorySection title="Database Migrations: The Version Control for Data">
      <p>
        A <strong>Migration</strong> is a script that modifies the database schema. It should be treated as "sacred" once applied to production.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="p-4 bg-zinc-900 text-zinc-400 rounded-lg font-mono text-[10px]">
          <p className="text-zinc-100 mb-2">// UP: Adding a new column</p>
          ALTER TABLE users ADD COLUMN last_login TIMESTAMP;
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-lg font-mono text-[10px]">
          <p className="text-zinc-500 mb-2">// DOWN: Reverting the change</p>
          ALTER TABLE users DROP COLUMN last_login;
        </div>
      </div>
      <p className="mt-4 text-xs text-zinc-500 italic">"Never revert a production migration. Instead, create a new one to fix the issue."</p>
    </TheorySection>

    <TheorySection title="Querying: ORMs vs. Raw SQL">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InfoCard title="Raw SQL">
          <p className="text-[10px] text-zinc-600">100% optimized. Full control. High risk of SQL Injection if not careful. Harder to maintain.</p>
        </InfoCard>
        <InfoCard title="Query Builders">
          <p className="text-[10px] text-zinc-600">Abstraction layer (Knex, Eloquent). Type-safe. Prevents SQLi. Easier to read.</p>
        </InfoCard>
        <InfoCard title="ORMs">
          <p className="text-[10px] text-zinc-600">Highest abstraction (Prisma, TypeORM). Maps objects to tables. Risk of N+1 if not understood.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <DiagramContainer caption="The 'N+1' Problem in Data Retrieval. Fetching related data in a loop causes database fatigue.">
      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-12">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-white mb-2">1</div>
            <span className="text-[10px] font-mono">Fetch Posts</span>
          </div>
          <div className="flex flex-col items-center opacity-30">
            <div className="w-12 h-12 bg-zinc-400 rounded-full flex items-center justify-center text-white mb-2">N</div>
            <span className="text-[10px] font-mono">Fetch Authors</span>
          </div>
        </div>
        <div className="text-xs text-zinc-400 italic">"Solution: Use JOINs or DataLoader patterns to batch requests."</div>
      </div>
    </DiagramContainer>
  </div>
);

const PerformanceChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Runtime & Memory Lifecycle</h2>
    
    <TheorySection title="The Memory Leak Trap: Node vs. PHP">
      <p>
        In <strong>PHP</strong>, the application is stateless. It loads, executes, and dies. 
        <strong>Memory leaks</strong> are almost impossible to accumulate on the server.
      </p>
      <p>
        In <strong>Node.js</strong> (and React SPAs), the application is a long-running process. 
        Uncleaned <strong>Observers</strong>, <strong>Promises</strong>, or global variables 
        will eat memory until the Virtual Machine crashes. This is the "Silent Killer" of modern web apps.
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <InfoCard title="OPcache (PHP)">
        <p className="text-xs text-zinc-600">Caches the compiled bytecode of PHP scripts, eliminating the need to load and parse the script on every request.</p>
      </InfoCard>
      <InfoCard title="Bun / Runtimes">
        <p className="text-xs text-zinc-600">Modern runtimes like Bun aim to eliminate the "Transpilation Tax," executing TypeScript directly without a heavy build step.</p>
      </InfoCard>
      <InfoCard title="Background Jobs">
        <p className="text-xs text-zinc-600">Systems like <strong>BullMQ</strong> provide stability via <strong>Exponential Backoff</strong>—if a job fails, it waits longer before each retry.</p>
      </InfoCard>
    </div>

    <TheorySection title="CPU & Memory Efficiency: Rust vs. JavaScript">
      <p>
        Modern platforms like <strong>Shopify</strong> are increasingly using <strong>Rust</strong> for server extensions. 
        Why? Because Rust offers near-native performance with memory safety, consuming significantly less CPU and memory than JavaScript for the same task.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-2 text-zinc-900">JavaScript (V8)</p>
          <p className="text-xs text-zinc-500">Fast development, but Garbage Collection (GC) pauses and higher memory footprint due to the VM.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl bg-zinc-900 text-white">
          <p className="font-bold text-sm mb-2">Rust</p>
          <p className="text-xs text-zinc-400">Steep learning curve, but no GC, predictable performance, and minimal resource usage.</p>
        </div>
      </div>
    </TheorySection>

    <InfoCard title="The 10ms Rule & Worker Architecture" className="bg-zinc-900 text-white border-none">
      <div className="space-y-4">
        <p className="text-sm font-serif italic opacity-80">"Web apps must prioritize response speed. Anything heavy goes to the worker."</p>
        <div className="grid grid-cols-3 gap-4 text-[10px] font-mono text-center">
          <div className="p-2 border border-zinc-700 rounded">HTTP REQ<br/>(Fast)</div>
          <div className="p-2 border border-zinc-700 rounded">REDIS QUEUE<br/>(Broker)</div>
          <div className="p-2 border border-zinc-700 rounded">WORKER<br/>(Heavy Lift)</div>
        </div>
      </div>
    </InfoCard>
  </div>
);

const InfrastructureChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Infrastructure & Pipelines</h2>
    
    <TheorySection title="Containerization & Orchestration">
      <p>
        Infrastructure is no longer hardware; it is <strong>Code</strong>. 
        We use <strong>Dockerfiles</strong> to define the environment and <strong>Docker Compose</strong> 
        or <strong>Kubernetes</strong> to orchestrate services (Web App, Workers, DBs).
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Virtualization vs. Containerization">
          <p className="text-xs text-zinc-600">
            <strong>VMs:</strong> Virtualize the hardware. Each has its own OS. Heavy and slow. 
            <strong>Containers:</strong> Virtualize the OS. Share the host kernel. Lightweight and fast.
          </p>
        </InfoCard>
        <InfoCard title="Serverless (FaaS)">
          <p className="text-xs text-zinc-600">
            Run code without managing servers. Scales automatically to zero. Best for event-driven tasks (e.g., AWS Lambda, Google Cloud Functions).
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="CI/CD Pipelines">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <GitBranch className="w-5 h-5 text-zinc-400" />
            <div className="text-xs">
              <p className="font-bold">Continuous Integration</p>
              <p className="text-zinc-500">Automated testing on every push. Prevents regression.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <RefreshCw className="w-5 h-5 text-zinc-400" />
            <div className="text-xs">
              <p className="font-bold">Continuous Deployment</p>
              <p className="text-zinc-500">Automated release to production once tests pass.</p>
            </div>
          </div>
        </div>
      </InfoCard>
      
      <InfoCard title="Supply Chain Security">
        <p className="text-sm text-zinc-600">
          Vulnerabilities often come from 3rd party dependencies. 
          <strong>Supply Chain Analysis</strong> must happen weekly to catch compromised packages 
          before they reach production.
        </p>
      </InfoCard>
    </div>
  </div>
);

const TestingChapter = () => {
  const data = [
    { name: 'Unit', value: 70, color: '#141414' },
    { name: 'Integration', value: 20, color: '#52525b' },
    { name: 'E2E', value: 10, color: '#a1a1aa' },
  ];

  return (
    <div className="space-y-12">
      <h2 className="text-5xl font-sans font-bold tracking-tight">Testing & QA Strategy</h2>
      
      <TheorySection title="TDD vs. BDD">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <InfoCard title="Test-Driven Development (TDD)">
          <p className="text-xs text-zinc-600 mb-4">A process where you write the test <strong>before</strong> the code. Follows the <strong>Red-Green-Refactor</strong> cycle.</p>
          <div className="flex gap-2">
            <span className="px-2 py-1 bg-red-100 text-red-700 text-[8px] font-bold rounded">RED</span>
            <span className="px-2 py-1 bg-green-100 text-green-700 text-[8px] font-bold rounded">GREEN</span>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-[8px] font-bold rounded">REFACTOR</span>
          </div>
        </InfoCard>
        <InfoCard title="Behavior-Driven Development (BDD)">
          <p className="text-xs text-zinc-600 mb-4">Focuses on the <strong>behavior</strong> of the system from the user's perspective. Uses <strong>Gherkin</strong> syntax: <em>Given, When, Then</em>.</p>
          <div className="p-2 bg-zinc-50 border border-zinc-100 rounded text-[9px] font-mono">
            GIVEN a user is logged in<br/>
            WHEN they click 'Delete'<br/>
            THEN the post is removed
          </div>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Mocking, Stubbing & Spying">
      <p>
        In unit testing, we must isolate the unit under test. We do this by replacing real dependencies with controlled objects.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="p-4 bg-white border border-zinc-200 rounded-xl">
          <h4 className="font-bold text-xs mb-1 italic">Mocks</h4>
          <p className="text-[10px] text-zinc-500">Pre-programmed with expectations (e.g., "this method will be called exactly once").</p>
        </div>
        <div className="p-4 bg-white border border-zinc-200 rounded-xl">
          <h4 className="font-bold text-xs mb-1 italic">Stubs</h4>
          <p className="text-[10px] text-zinc-500">Provide canned answers to calls made during the test (e.g., "always return true").</p>
        </div>
        <div className="p-4 bg-white border border-zinc-200 rounded-xl">
          <h4 className="font-bold text-xs mb-1 italic">Spies</h4>
          <p className="text-[10px] text-zinc-500">Record information about how they were called (e.g., "what arguments were passed?").</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Mutation Testing">
      <p>
        "Who tests the tests?" Mutation testing involves changing your code in small ways (mutants) and seeing if your tests fail. If the tests still pass, the mutant "survived," meaning your tests are weak.
      </p>
    </TheorySection>

    <TheorySection title="The Testing Pyramid: Speed vs. Confidence">
      <p>
        The testing pyramid is a framework that helps developers and QA professionals create a balanced suite of tests. It suggests having a large number of low-level unit tests, a smaller number of integration tests, and even fewer high-level end-to-end tests.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Unit Tests</p>
          <p className="text-[10px] text-zinc-500">Test individual functions or classes in isolation. Fast and cheap.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Integration Tests</p>
          <p className="text-[10px] text-zinc-500">Test how different parts of the system work together (e.g., API + DB).</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">E2E Tests</p>
          <p className="text-[10px] text-zinc-500">Test the entire system from the user's perspective. Slow and expensive.</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Unit vs. E2E: The Speed/Cost Trade-off">
        <p>
          <strong>Unit Tests</strong> are fundamental. They are fast (hundreds per second) and cheap. A 90% coverage is a realistic and recommended goal for large systems.
        </p>
        <p>
          <strong>End-to-End (E2E) Tests</strong> simulate real user behavior in a browser. They are slow (seconds or minutes) and fragile, but they provide the highest confidence that the "User Flow" is working.
        </p>
      </TheorySection>

      <TheorySection title="Data Seeding & Anonymization">
        <p>
          To test effectively, you need <strong>Data</strong>. 
          <strong>Seeding</strong> is the process of populating a test database with artificial but realistic data. 
          Alternatively, you can <strong>Anonymize</strong> production data to use in a staging environment.
        </p>
      </TheorySection>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="space-y-6">
          <InfoCard title="User Flows (BDD)">
            <p className="text-sm text-zinc-600">
              Focus E2E tests on critical <strong>User Stories</strong> (e.g., "User can complete checkout"). 
              Don't test every edge case with E2E; that's what Unit tests are for.
            </p>
          </InfoCard>
          <InfoCard title="Testing Types">
            <ul className="text-xs space-y-2 text-zinc-500">
              <li>• <strong>Unit:</strong> Fast, cheap, isolated. Target: 90% coverage.</li>
              <li>• <strong>Integration:</strong> Tests interaction between modules/services.</li>
              <li>• <strong>E2E:</strong> Slow, expensive, high confidence. (Playwright/Cypress).</li>
            </ul>
          </InfoCard>
        </div>
      </div>
    </div>
  );
};

const CommunicationChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">API Protocols & Real-time</h2>
    
    <TheorySection title="The Evolving Landscape of API Protocols">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {[
          { t: "REST", d: "Standard HTTP methods, stateless, resource-based." },
          { t: "Webhooks", d: "Server-to-server callbacks for real-time events." },
          { t: "GraphQL", d: "Query language for APIs, get exactly what you need." },
          { t: "SOAP", d: "XML-based protocol for structured information exchange." },
          { t: "WebSocket", d: "Full-duplex communication over a single TCP connection." },
          { t: "gRPC", d: "High-performance RPC framework using Protocol Buffers." }
        ].map((p, i) => (
          <div key={i} className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl">
            <p className="font-bold text-xs mb-1">{p.t}</p>
            <p className="text-[10px] text-zinc-500">{p.d}</p>
          </div>
        ))}
      </div>
    </TheorySection>

    <TheorySection title="REST vs. GraphQL: The Backend Trade-off">
      <p>
        <strong>REST</strong> is the industry standard. It's predictable and easy to cache. However, it often leads 
        to <strong>Over-fetching</strong> (getting more data than needed) or <strong>Under-fetching</strong> 
        (requiring multiple requests to get related data).
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="REST (Predictable)">
          <p className="text-xs text-zinc-600">
            <strong>Pros:</strong> Simple, standard, excellent caching. <strong>Cons:</strong> Fixed response shape, multiple round-trips.
          </p>
        </InfoCard>
        <InfoCard title="GraphQL (Flexible)">
          <p className="text-xs text-zinc-600">
            <strong>Pros:</strong> Client defines response, single request. <strong>Cons:</strong> Complex backend, hard to cache, N+1 risk.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="gRPC: High Performance RPC">
      <p>
        <strong>gRPC</strong> is a modern open-source high-performance RPC framework that can run in any environment. It uses <strong>Protocol Buffers</strong> (Protobuf) for serialization, making it much faster and smaller than JSON over HTTP.
      </p>
    </TheorySection>

    <TheorySection title="API Best Practices: Rate Limiting & Security">
      <p>
        An API without <strong>Rate Limiting</strong> is a vulnerability. It's the first line of defense against DoS attacks and brute-force attempts.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Fixed Window</p>
          <p className="text-[10px] text-zinc-500">Simple: 100 requests per minute. Resets at the start of the next minute.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Sliding Window</p>
          <p className="text-[10px] text-zinc-500">Smoother: 100 requests in any 60-second period. Prevents bursts at the boundary.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl bg-zinc-900 text-white">
          <p className="font-bold text-sm mb-1">Token Bucket</p>
          <p className="text-[10px] text-zinc-400">Flexible: Allows bursts of traffic while maintaining an average rate over time.</p>
        </div>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Real-time Communication">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-zinc-300"></div>
            <div>
              <p className="font-bold text-sm">Polling</p>
              <p className="text-[10px] text-zinc-400">Client asks periodically. High overhead, but works everywhere.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-zinc-500"></div>
            <div>
              <p className="font-bold text-sm">SSE (Server-Sent Events)</p>
              <p className="text-[10px] text-zinc-400">One-way stream. Perfect for notifications or live feeds.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-zinc-900"></div>
            <div>
              <p className="font-bold text-sm">WebSockets</p>
              <p className="text-[10px] text-zinc-400">Full-duplex. Essential for games or collaborative tools.</p>
            </div>
          </div>
        </div>
      </InfoCard>
      
      <InfoCard title="API Documentation">
        <p className="text-sm text-zinc-600">
          Manual documentation is a failure. Use <strong>OpenAPI/Swagger</strong> or <strong>Type-safe</strong> 
          contracts (like tRPC) to ensure the client and server are always in sync.
        </p>
      </InfoCard>
    </div>
  </div>
);

const SecurityChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Security & Sustainability</h2>
    
    <TheorySection title="Cybersecurity 101: The CIA Triad">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        <InfoCard title="Confidentiality">
          <p className="text-xs text-zinc-600">Ensuring that sensitive information is accessible only to authorized individuals.</p>
        </InfoCard>
        <InfoCard title="Integrity">
          <p className="text-xs text-zinc-600">Maintaining the accuracy and completeness of data, preventing unauthorized modification.</p>
        </InfoCard>
        <InfoCard title="Availability">
          <p className="text-xs text-zinc-600">Ensuring that information and resources are available to authorized users when needed.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Cross-Site Scripting (XSS)">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h4 className="font-bold">Types of XSS</h4>
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Reflected XSS:</strong> Script is "reflected" off a web application to the victim's browser (e.g., via URL params).</li>
            <li>• <strong>Stored XSS:</strong> Script is permanently stored on the server (e.g., in a database/comment section).</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold">Mitigation</h4>
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Input Sanitization:</strong> Clean user input.</li>
            <li>• <strong>Output Encoding:</strong> Escape data before rendering.</li>
            <li>• <strong>CSP:</strong> Content Security Policy headers.</li>
            <li>• <strong>HttpOnly Cookies:</strong> Prevent JS access to session tokens.</li>
          </ul>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="10 Good Coding Principles">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
        {[
          "Code Specs", "Docs & Comments", "Robustness", "SOLID", "Easy Testing",
          "Abstraction", "Design Patterns", "No Global Deps", "Refactoring", "Security First"
        ].map((p, i) => (
          <div key={i} className="p-3 bg-zinc-50 border border-zinc-100 rounded-lg text-center">
            <p className="text-[10px] font-bold text-zinc-800">{p}</p>
          </div>
        ))}
      </div>
    </TheorySection>

    <TheorySection title="Cross-Site Request Forgery (CSRF)">
      <p>
        CSRF is an attack that forces an authenticated user to execute unwanted actions on a web application in which they're currently authenticated.
      </p>
      <div className="p-4 bg-zinc-900 text-zinc-400 rounded-xl mt-4">
        <p className="font-bold text-zinc-100 mb-2">The Solution: Anti-CSRF Tokens</p>
        <p className="text-xs">The server generates a unique, cryptographically strong token for the user's session. This token must be included in every state-changing request (POST, PUT, DELETE). The server validates the token before processing the request.</p>
      </div>
    </TheorySection>

    <TheorySection title="SSRF & Supply Chain Attacks">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <InfoCard title="Server-Side Request Forgery">
          <p className="text-xs text-zinc-600">Occurs when a backend application uses user input to make network requests. Attackers can use this to scan internal networks or access metadata services (e.g., AWS IMDS).</p>
        </InfoCard>
        <InfoCard title="Supply Chain Attacks">
          <p className="text-xs text-zinc-600">Involves injecting malicious code into third-party dependencies. Always audit your <code>package.json</code> and use tools like <code>npm audit</code> or Snyk.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Hashing vs. Encryption">
      <p>
        <strong>Hashing</strong> is a one-way function (e.g., for passwords). <strong>Encryption</strong> is two-way (requires a key to decrypt).
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="p-4 bg-white border border-zinc-200 rounded-xl">
          <h4 className="font-bold text-sm mb-2">Salting</h4>
          <p className="text-[10px] text-zinc-500">Adding a unique, random string to each password before hashing to prevent Rainbow Table attacks.</p>
        </div>
        <div className="p-4 bg-white border border-zinc-200 rounded-xl">
          <h4 className="font-bold text-sm mb-2">Pepper</h4>
          <p className="text-[10px] text-zinc-500">A secret key added to all passwords, stored separately from the database (e.g., in an HSM or Env Var).</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="The 'Unsecure Deserialization' Threat">
      <p>
        This is one of the most dangerous vulnerabilities. If an application deserializes untrusted data 
        without validation, an attacker can execute arbitrary code on your server. 
        <strong>Always</strong> use safe parsers and strictly validate schemas.
      </p>
    </TheorySection>

    <TheorySection title="OWASP Top 10 & Beyond">
      <p>
        The OWASP Top 10 is a standard awareness document for developers and web application security. It represents a broad consensus about the most critical security risks to web applications.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">Broken Access Control</p>
          <p className="text-[10px] text-zinc-500">Users can access data outside of their permissions. Enforce server-side checks.</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-sm">Cryptographic Failures</p>
          <p className="text-[10px] text-zinc-500">Exposure of sensitive data (PII). Use TLS for all data in transit.</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Zero Trust Architecture">
      <p>
        "Never trust, always verify." Every request, even from inside the network, must be authenticated, authorized, and encrypted.
      </p>
    </TheorySection>

    <TheorySection title="Authentication & Authorization">
      <p>
        <strong>Authentication (AuthN)</strong> is verifying who a user is. <strong>Authorization (AuthZ)</strong> is verifying what they can do.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="p-4 bg-white border border-zinc-200 rounded-xl shadow-sm">
          <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-500 mb-2 italic">OAuth 2.0</h3>
          <p className="text-xs text-zinc-600">An authorization framework that enables applications to obtain limited access to user accounts on an HTTP service.</p>
        </div>
        <div className="p-4 bg-white border border-zinc-200 rounded-xl shadow-sm">
          <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-500 mb-2 italic">OpenID Connect (OIDC)</h3>
          <p className="text-xs text-zinc-600">An identity layer on top of OAuth 2.0 that allows clients to verify the identity of the end-user based on the authentication performed by an Authorization Server.</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Stateful vs. Stateless Authentication">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="font-bold text-lg">Stateful (Sessions)</h4>
          <p className="text-xs text-zinc-600 leading-relaxed">
            The server stores session data (in Redis or DB). The client only has a <code>SessionID</code> in a cookie. 
            <strong>Pros:</strong> Easy to revoke. <strong>Cons:</strong> Harder to scale horizontally.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-lg">Stateless (JWT)</h4>
          <p className="text-xs text-zinc-600 leading-relaxed">
            The server sends a signed <strong>JSON Web Token</strong>. The client stores it (LocalStorage/Cookie). 
            <strong>Pros:</strong> No DB lookup needed. <strong>Cons:</strong> Hard to revoke before expiration.
          </p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Encryption vs. Hashing">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <InfoCard title="Hashing (Passwords)">
          <p className="text-xs text-zinc-600">One-way transformation. <strong>Never</strong> store plain text. Use <strong>bcrypt</strong> or <strong>Argon2</strong> with a salt.</p>
        </InfoCard>
        <InfoCard title="Encryption (Data)">
          <p className="text-xs text-zinc-600">Two-way transformation. Used for sensitive data (PII). Requires a <strong>Secret Key</strong> to decrypt.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <InfoCard title="Vulnerability Analysis">
        <ul className="space-y-3">
          <li className="flex flex-col">
            <span className="font-bold text-sm">XSS (Cross-Site Scripting)</span>
            <span className="text-xs text-zinc-500">Injecting malicious JS. Use Content Security Policy (CSP) and sanitize inputs.</span>
          </li>
          <li className="flex flex-col">
            <span className="font-bold text-sm">SSRF (Server-Side Request Forgery)</span>
            <span className="text-xs text-zinc-500">Server makes requests to internal resources. Validate all user-provided URLs.</span>
          </li>
          <li className="flex flex-col">
            <span className="font-bold text-sm">DoS (Denial of Service)</span>
            <span className="text-xs text-zinc-500">Resource exhaustion. Use Rate Limiting and optimize expensive operations (like regex).</span>
          </li>
        </ul>
      </InfoCard>
      
      <InfoCard title="SOLID: The Liskov Principle">
        <p className="text-sm text-zinc-600 mb-4">
          "Objects of a superclass should be replaceable with objects of its subclasses without breaking the application."
        </p>
        <div className="p-4 bg-zinc-50 rounded-lg border border-zinc-200">
          <p className="text-xs font-mono text-zinc-800">
            Sustainability {">"} Cleverness.
          </p>
        </div>
      </InfoCard>
    </div>
  </div>
);

const DesignPatternsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Design Patterns & SOLID</h2>
    
    <TheorySection title="SOLID Principles: The Foundation of Clean Code">
      <p>
        SOLID is a mnemonic acronym for five design principles intended to make software designs more understandable, flexible, and maintainable.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-8">
        {[
          { t: "S", name: "Single Responsibility", d: "A class should have one, and only one, reason to change." },
          { t: "O", name: "Open/Closed", d: "Software entities should be open for extension, but closed for modification." },
          { t: "L", name: "Liskov Substitution", d: "Subtypes must be substitutable for their base types." },
          { t: "I", name: "Interface Segregation", d: "Clients should not be forced to depend on methods they do not use." },
          { t: "D", name: "Dependency Inversion", d: "Depend on abstractions, not concretions." }
        ].map((p, i) => (
          <div key={i} className="p-4 bg-white border border-zinc-200 rounded-xl shadow-sm">
            <p className="font-mono text-xl font-bold text-zinc-900 mb-1">{p.t}</p>
            <p className="font-bold text-[10px] mb-2">{p.name}</p>
            <p className="text-[9px] text-zinc-500 leading-tight">{p.d}</p>
          </div>
        ))}
      </div>
    </TheorySection>

    <TheorySection title="Creational Patterns">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <InfoCard title="Singleton">
          <p className="text-xs text-zinc-600 mb-4">Ensures a class has only one instance and provides a global point of access to it. Frequently used for database connectors to avoid multiple unnecessary connections.</p>
          <div className="p-3 bg-zinc-50 border border-zinc-100 rounded font-mono text-[10px]">
            const db = Database.getInstance();
          </div>
        </InfoCard>
        <InfoCard title="Factory Method">
          <p className="text-xs text-zinc-600 mb-4">Provides an interface for creating objects in a superclass, but allows subclasses to alter the type of objects that will be created. Useful when object instantiation is complex.</p>
          <div className="p-3 bg-zinc-50 border border-zinc-100 rounded font-mono text-[10px]">
            const logger = LoggerFactory.create('cloud');
          </div>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Structural Patterns: The Proxy & Facade">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Proxy Pattern">
          <p className="text-xs text-zinc-600">
            A placeholder for another object to control access to it. Used for lazy loading, logging, or access control.
          </p>
        </InfoCard>
        <InfoCard title="Facade Pattern">
          <p className="text-xs text-zinc-600">
            Provides a simplified interface to a complex library, framework, or any other complex set of classes.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Behavioral Patterns: Command & Memento">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Command Pattern">
          <p className="text-xs text-zinc-600">
            Turns a request into a stand-alone object that contains all information about the request. This transformation lets you pass requests as a method arguments, delay or queue a request's execution, and support undoable operations.
          </p>
        </InfoCard>
        <InfoCard title="Memento Pattern">
          <p className="text-xs text-zinc-600">
            Lets you save and restore the previous state of an object without revealing the details of its implementation.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Dependency Injection (DI) & Containers">
      <p>
        <strong>Dependency Injection</strong> is a design pattern in which an object or function receives other objects or functions that it depends on. 
        A <strong>Dependency Injection Container (DIC)</strong> is a tool that manages the instantiation and injection of these dependencies automatically.
      </p>
      <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl font-mono text-xs mt-4">
        // Manual Injection<br/>
        const db = new Database();<br/>
        const service = new UserService(db);<br/><br/>
        // Container Injection (DIC)<br/>
        const service = container.get('UserService');
      </div>
    </TheorySection>

    <TheorySection title="The Gang of Four (GoF) Legacy">
      <p>
        Design patterns are typical solutions to common problems in software design. They are like 
        blueprints that you can customize to solve a particular design problem in your code.
      </p>
      <p>
        They are categorized into three main groups: <strong>Creational</strong> (how objects are created), 
        <strong>Structural</strong> (how classes/objects are composed), and <strong>Behavioral</strong> 
        (how objects communicate).
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <InfoCard title="Creational: Factory">
        <p className="text-xs text-zinc-600">
          Provides an interface for creating objects in a superclass, but allows subclasses to alter the 
          type of objects that will be created. Decouples the client from the concrete classes.
        </p>
      </InfoCard>
      <InfoCard title="Structural: Adapter">
        <p className="text-xs text-zinc-600">
          Allows objects with incompatible interfaces to collaborate. It's the "wrapper" that translates 
          one interface into another.
        </p>
      </InfoCard>
      <InfoCard title="Behavioral: Strategy">
        <p className="text-xs text-zinc-600">
          Defines a family of algorithms, puts each of them into a separate class, and makes their 
          objects interchangeable. Perfect for switching logic at runtime.
        </p>
      </InfoCard>
    </div>

    <DiagramContainer caption="The Observer Pattern: A subscription mechanism to notify multiple objects about any events that happen to the object they're observing.">
      <div className="flex items-center gap-8">
        <div className="p-4 bg-zinc-900 text-white rounded-lg font-mono text-xs">Subject (State)</div>
        <div className="flex flex-col gap-2">
          <div className="p-2 border border-zinc-300 rounded text-[10px]">Observer A</div>
          <div className="p-2 border border-zinc-300 rounded text-[10px]">Observer B</div>
          <div className="p-2 border border-zinc-300 rounded text-[10px]">Observer C</div>
        </div>
      </div>
    </DiagramContainer>
  </div>
);

const DistributedSystemsChapter = () => {
  const capData = [
    { name: 'Consistency', value: 100, fullMark: 100 },
    { name: 'Availability', value: 100, fullMark: 100 },
    { name: 'Partition Tolerance', value: 100, fullMark: 100 },
  ];

  return (
    <div className="space-y-12">
      <h2 className="text-5xl font-sans font-bold tracking-tight">Distributed Systems</h2>
      
      <TheorySection title="The CAP Theorem">
        <p>
          In a distributed data store, you can only provide two of the following three guarantees: 
          <strong>Consistency</strong> (every read receives the most recent write), 
          <strong>Availability</strong> (every request receives a response), and 
          <strong>Partition Tolerance</strong> (the system continues to operate despite network failures).
        </p>
        <p>
          Since network partitions are inevitable in distributed systems, we must choose between 
          <strong>CP</strong> (Consistency/Partition Tolerance) or <strong>AP</strong> (Availability/Partition Tolerance).
        </p>
      </TheorySection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <InfoCard title="PACELC Theorem">
          <p className="text-sm text-zinc-600">
            An extension of CAP. It states that in case of partition (P), one has to choose between 
            availability (A) and consistency (C), but else (E), even when the system is running normally 
            without partitions, one has to choose between latency (L) and consistency (C).
          </p>
        </InfoCard>
        
        <div className="p-8 bg-white border border-zinc-200 rounded-xl flex flex-col items-center justify-center">
          <div className="relative w-48 h-48">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 border-2 border-zinc-900 rounded-full flex items-center justify-center text-[10px] font-bold">CONSISTENCY</div>
            <div className="absolute bottom-0 left-0 w-24 h-24 border-2 border-zinc-400 rounded-full flex items-center justify-center text-[10px] font-bold">AVAILABILITY</div>
            <div className="absolute bottom-0 right-0 w-24 h-24 border-2 border-zinc-400 rounded-full flex items-center justify-center text-[10px] font-bold">PARTITION TOL.</div>
          </div>
          <p className="mt-4 text-[10px] text-zinc-400 uppercase tracking-widest font-mono">Pick Two</p>
        </div>
      </div>

      <TheorySection title="Eventual Consistency">
        <p>
          A consistency model used in distributed computing to achieve high availability. 
          It informally guarantees that, if no new updates are made to a given data item, 
          eventually all accesses to that item will return the last updated value.
        </p>
      </TheorySection>
    </div>
  );
};

const ArchitecturePatternsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Architecture Patterns</h2>
    
    <TheorySection title="Top 9 System Integrations">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {[
          { t: "Peer-to-Peer", d: "Direct communication without a central coordinator." },
          { t: "API Gateway", d: "Single entry point for all client requests." },
          { t: "Pub-Sub", d: "Decouples producers from consumers via a broker." },
          { t: "Request-Response", d: "Fundamental pattern: client sends, server waits." },
          { t: "Event Sourcing", d: "Store state changes as a sequence of events." },
          { t: "ETL", d: "Extract, Transform, Load data into a destination." },
          { t: "Batching", d: "Accumulate data and process as a single group." },
          { t: "Streaming", d: "Continuous ingestion and analysis in real-time." },
          { t: "Orchestration", d: "Central coordinator managing interactions." }
        ].map((p, i) => (
          <div key={i} className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl">
            <p className="font-bold text-xs mb-1">{p.t}</p>
            <p className="text-[10px] text-zinc-500">{p.d}</p>
          </div>
        ))}
      </div>
    </TheorySection>

    <TheorySection title="Clean Architecture: The Dependency Rule">
      <p>
        Clean Architecture is a software design philosophy that separates the elements of a design into ring levels. The main rule is that <strong>dependencies can only point inwards</strong>.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        <div className="p-3 bg-zinc-900 text-white rounded">
          <p className="font-bold text-xs uppercase tracking-tighter">Entities</p>
          <p className="text-[10px] text-zinc-400">Enterprise-wide business rules. Plain objects/functions.</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs uppercase tracking-tighter">Use Cases</p>
          <p className="text-[10px] text-zinc-500">Application-specific business rules. Orchestrate data flow.</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs uppercase tracking-tighter">Interface Adapters</p>
          <p className="text-[10px] text-zinc-500">Convert data from use cases to external formats (e.g., Controllers, Presenters).</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs uppercase tracking-tighter">Frameworks & Drivers</p>
          <p className="text-[10px] text-zinc-500">External tools like DBs, UI, Web Frameworks. The outermost layer.</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Hexagonal Architecture (Ports & Adapters)">
      <p>
        The goal is to create a loosely coupled application where the <strong>Domain Logic</strong> 
        is isolated from external concerns like databases, UI, or external APIs.
      </p>
      <p>
        <strong>Ports</strong> are interfaces that define how the outside world can interact with the domain. 
        <strong>Adapters</strong> are the implementations of these interfaces (e.g., a SQL Adapter, a REST Adapter).
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Microservices vs. Monolith">
        <div className="space-y-4">
          <div className="p-3 bg-zinc-50 rounded border border-zinc-100">
            <p className="font-bold text-xs">Monolith</p>
            <p className="text-[10px] text-zinc-500">Single codebase. Easy to deploy initially, but becomes a "Big Ball of Mud" as it grows.</p>
          </div>
          <div className="p-3 bg-zinc-900 text-white rounded">
            <p className="font-bold text-xs">Microservices</p>
            <p className="text-[10px] text-zinc-300">Independent services. Scales teams and systems, but introduces massive operational complexity.</p>
          </div>
        </div>
      </InfoCard>
      
      <InfoCard title="Event-Driven Architecture (EDA)">
        <p className="text-sm text-zinc-600">
          A software architecture paradigm promoting the production, detection, consumption of, and 
          reaction to events. Services communicate via an <strong>Event Bus</strong> (Kafka, RabbitMQ), 
          leading to highly decoupled systems.
        </p>
      </InfoCard>
    </div>

    <DiagramContainer caption="Hexagonal Architecture: The Domain is at the center, surrounded by Ports, which are implemented by Adapters.">
      <div className="relative w-64 h-64 flex items-center justify-center">
        <div className="w-32 h-32 bg-zinc-900 rounded-full flex items-center justify-center text-white text-xs z-10">DOMAIN</div>
        <div className="absolute w-48 h-48 border-2 border-dashed border-zinc-300 rounded-full animate-[spin_20s_linear_infinite]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 p-2 bg-white border border-zinc-200 rounded text-[8px]">HTTP Adapter</div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 p-2 bg-white border border-zinc-200 rounded text-[8px]">DB Adapter</div>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-white border border-zinc-200 rounded text-[8px]">Queue Adapter</div>
      </div>
    </DiagramContainer>
  </div>
);

const AdvancedDataSystemsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Advanced Data Systems</h2>
    
    <TheorySection title="Beyond SQL: The NoSQL Revolution">
      <p>
        NoSQL databases are designed for specific data models and have flexible schemas for building 
        modern applications. They are widely recognized for their ease of development, functionality, 
        and performance at scale.
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <InfoCard title="Document (MongoDB)">
        <p className="text-[10px] text-zinc-600">Stores data in JSON-like documents. Great for content management and catalogs.</p>
      </InfoCard>
      <InfoCard title="Key-Value (Redis)">
        <p className="text-[10px] text-zinc-600">Simplest NoSQL type. Highly scalable for caching and session management.</p>
      </InfoCard>
      <InfoCard title="Graph (Neo4j)">
        <p className="text-[10px] text-zinc-600">Focuses on relationships between data points. Essential for social networks and fraud detection.</p>
      </InfoCard>
      <InfoCard title="Columnar (Cassandra)">
        <p className="text-[10px] text-zinc-600">Optimized for reading and writing columns of data rather than rows. Used for big data analytics.</p>
      </InfoCard>
    </div>

    <TheorySection title="ACID vs. BASE">
      <p>
        Relational databases prioritize <strong>ACID</strong> (Atomicity, Consistency, Isolation, Durability) 
        to ensure data integrity.
      </p>
      <p>
        Many NoSQL databases follow the <strong>BASE</strong> model: <strong>B</strong>asically <strong>A</strong>vailable, 
        <strong>S</strong>oft state, <strong>E</strong>ventual consistency. This trade-off allows for 
        massive horizontal scaling.
      </p>
    </TheorySection>
  </div>
);

const ArchitectureBasicsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Architecture Basics</h2>
    
    <TheorySection title="What is Software Architecture?">
      <p>
        Software architecture is the fundamental structure of a software system and the discipline of creating such structures and systems. 
        Each structure comprises software elements, relations among them, and properties of both elements and relations.
      </p>
      <p>
        It's about making the <strong>important decisions</strong> that are hard to change later. It's the "blueprint" for the system.
      </p>
    </TheorySection>

    <TheorySection title="The Architect's Role">
      <p>
        An architect is not just a senior developer. They are a bridge between business goals and technical execution. 
        Their role involves:
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-xs text-zinc-600">
        <li className="p-3 bg-zinc-50 border border-zinc-100 rounded-lg"><strong>Stakeholder Management:</strong> Understanding the needs of users, business owners, and developers.</li>
        <li className="p-3 bg-zinc-50 border border-zinc-100 rounded-lg"><strong>Risk Mitigation:</strong> Identifying potential bottlenecks or points of failure early.</li>
        <li className="p-3 bg-zinc-50 border border-zinc-100 rounded-lg"><strong>Technology Selection:</strong> Choosing the right tools for the job, not just the newest ones.</li>
        <li className="p-3 bg-zinc-50 border border-zinc-100 rounded-lg"><strong>Mentorship:</strong> Guiding the team to follow the architectural vision.</li>
      </ul>
    </TheorySection>

    <TheorySection title="Architecture Trade-offs">
      <p>
        Every architectural decision has a trade-off. There is no "perfect" architecture, only the <strong>best fit</strong> for the current constraints.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Speed vs. Quality</p>
          <p className="text-[10px] text-zinc-500">Moving fast can introduce technical debt. Moving slow can miss market opportunities.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Cost vs. Performance</p>
          <p className="text-[10px] text-zinc-500">High-performance systems often require expensive infrastructure and complex code.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl bg-zinc-900 text-white">
          <p className="font-bold text-sm mb-1">Simplicity vs. Scalability</p>
          <p className="text-[10px] text-zinc-400">Simple systems are easier to maintain but might not handle millions of users.</p>
        </div>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="The Architecture Goal">
        <p className="text-sm text-zinc-700">
          The primary goal of architecture is to identify the requirements that affect the structure of the application. 
          Good architecture reduces the business risks associated with building a technical solution.
        </p>
      </InfoCard>
      <InfoCard title="Architecture Decision Records (ADRs)">
        <p className="text-sm text-zinc-700">
          ADRs are short text files that capture a significant architectural decision along with its context and consequences. 
          They provide a "paper trail" for future developers to understand <em>why</em> a decision was made.
        </p>
      </InfoCard>
    </div>

    <DiagramContainer caption="The Architecture Lifecycle: From requirements to implementation and evolution.">
      <div className="flex items-center gap-4">
        <div className="p-4 bg-zinc-100 border border-zinc-200 rounded-lg text-xs font-bold">Requirements</div>
        <ChevronRight className="w-4 h-4 text-zinc-400" />
        <div className="p-4 bg-zinc-900 text-white rounded-lg text-xs font-bold">Architecture</div>
        <ChevronRight className="w-4 h-4 text-zinc-400" />
        <div className="p-4 bg-zinc-100 border border-zinc-200 rounded-lg text-xs font-bold">Design</div>
        <ChevronRight className="w-4 h-4 text-zinc-400" />
        <div className="p-4 bg-zinc-100 border border-zinc-200 rounded-lg text-xs font-bold">Code</div>
      </div>
    </DiagramContainer>

    <TheorySection title="The Request Life Cycle">
      <p>
        Understanding the <strong>HTTP Request Life Cycle</strong> is fundamental. Every framework (Express, Laravel, Spring) manages this process specifically, but the core steps are universal:
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        {[
          { step: "Routing", desc: "The framework decides which code handles the incoming URL." },
          { step: "Middleware", desc: "Code that runs before the main logic (Auth, Logging, CSRF)." },
          { step: "Controller", desc: "The core business logic that processes the request." },
          { step: "Response", desc: "The data (JSON/HTML) sent back to the client." }
        ].map((item, i) => (
          <div key={i} className="p-4 bg-white border border-zinc-200 rounded-xl shadow-sm">
            <p className="font-mono text-[10px] text-zinc-400 mb-1">STEP 0{i+1}</p>
            <p className="font-bold text-sm mb-1">{item.step}</p>
            <p className="text-[10px] text-zinc-500">{item.desc}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-zinc-600">
        Some frameworks allow <strong>post-response tasks</strong> (like cleanup or logging) to run after the client has received the data, improving perceived performance.
      </p>
    </TheorySection>

    <TheorySection title="Frameworks & Dependency Injection">
      <p>
        Modern frameworks use a <strong>Dependency Injection Container (DIC)</strong> to manage object creation. 
        Instead of manually instantiating classes (<code>new Database()</code>), the framework "injects" the dependencies automatically.
      </p>
      <div className="p-6 bg-zinc-900 text-zinc-400 rounded-2xl font-mono text-xs leading-relaxed">
        <p className="text-zinc-500 mb-2">// Manual (Hard to test)</p>
        <p>class UserService {"{"}</p>
        <p className="ml-4">constructor() {"{"} this.db = new Database(); {"}"}</p>
        <p>{"}"}</p>
        <p className="text-zinc-500 my-2 mt-4">// Dependency Injection (Flexible)</p>
        <p>class UserService {"{"}</p>
        <p className="ml-4">constructor(db) {"{"} this.db = db; {"}"}</p>
        <p>{"}"}</p>
      </div>
    </TheorySection>
  </div>
);

const RequirementsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Requirements Engineering</h2>
    
    <TheorySection title="Functional vs. Non-Functional">
      <p>
        <strong>Functional Requirements</strong> define what the system <em>does</em> (e.g., "User can log in"). 
        <strong>Non-Functional Requirements</strong> (NFRs) define how the system <em>is</em> (e.g., "System must be available 99.9% of the time").
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="The '-ilities' (NFRs)">
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Availability:</strong> The system is up when needed.</li>
            <li>• <strong>Scalability:</strong> The system can handle growth.</li>
            <li>• <strong>Maintainability:</strong> The code is easy to change.</li>
            <li>• <strong>Reliability:</strong> The system performs consistently.</li>
            <li>• <strong>Security:</strong> The system is protected from threats.</li>
          </ul>
        </InfoCard>
        <InfoCard title="Constraints">
          <p className="text-sm text-zinc-700 mb-4">
            Constraints are non-negotiable limitations on the system.
          </p>
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Budget:</strong> Limited financial resources.</li>
            <li>• <strong>Time:</strong> Strict deadlines or market windows.</li>
            <li>• <strong>Technology:</strong> Required use of specific stacks or legacy systems.</li>
            <li>• <strong>Compliance:</strong> Legal or regulatory requirements (GDPR, HIPAA).</li>
          </ul>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="User Stories & Acceptance Criteria">
      <p>
        User stories are short, simple descriptions of a feature told from the perspective of the person who desires the new capability.
      </p>
      <div className="p-6 bg-zinc-900 text-white rounded-2xl mt-6">
        <p className="font-mono text-[10px] text-zinc-400 mb-2">TEMPLATE</p>
        <p className="text-lg font-serif italic">"As a [user], I want to [action] so that [benefit]."</p>
      </div>
      <p className="mt-6 text-sm text-zinc-700">
        <strong>Acceptance Criteria (AC)</strong> are the conditions that a software product must satisfy to be accepted by a user, customer, or other stakeholder.
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Common Quality Attributes">
        <ul className="text-xs space-y-2 text-zinc-600">
          <li>• <strong>Scalability:</strong> Ability to handle increasing load.</li>
          <li>• <strong>Availability:</strong> Percentage of time the system is operational.</li>
          <li>• <strong>Reliability:</strong> Probability that the system performs its function.</li>
          <li>• <strong>Maintainability:</strong> Ease with which a system can be modified.</li>
        </ul>
      </InfoCard>
      <InfoCard title="Stakeholder Mapping">
        <p className="text-sm text-zinc-700">
          Identifying who is affected by the system. <strong>Users</strong> care about usability; 
          <strong>Developers</strong> care about maintainability; <strong>Business Owners</strong> care about cost and time-to-market.
        </p>
      </InfoCard>
    </div>
  </div>
);

const ClientServerChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Client-Server Model</h2>
    
    <TheorySection title="The Fundamental Interaction">
      <p>
        The client-server model is a distributed application structure that partitions tasks or workloads between 
        the providers of a resource or service, called <strong>servers</strong>, and service requesters, called <strong>clients</strong>.
      </p>
    </TheorySection>

    <DiagramContainer caption="The Request-Response Cycle: Client initiates, Server processes and responds.">
      <div className="flex items-center gap-12">
        <div className="flex flex-col items-center gap-2">
          <Monitor className="w-12 h-12 text-zinc-900" />
          <span className="text-xs font-bold">Client</span>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-24 bg-zinc-900 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-zinc-900 rotate-45 border-t border-r border-white"></div>
            </div>
            <span className="text-[10px] font-mono">Request</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-24 bg-zinc-400 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 bg-zinc-400 rotate-45 border-b border-l border-white"></div>
            </div>
            <span className="text-[10px] font-mono text-zinc-400">Response</span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Server className="w-12 h-12 text-zinc-900" />
          <span className="text-xs font-bold">Server</span>
        </div>
      </div>
    </DiagramContainer>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Thin vs. Thick Clients">
        <p className="text-sm text-zinc-700">
          <strong>Thin Clients</strong> do minimal processing (e.g., a simple web browser). 
          <strong>Thick Clients</strong> do significant processing (e.g., a native mobile app or a heavy SPA).
        </p>
      </InfoCard>
      <InfoCard title="Stateless vs. Stateful">
        <p className="text-sm text-zinc-700">
          <strong>Stateless</strong> servers don't store client data between requests (REST). 
          <strong>Stateful</strong> servers maintain a session for each client (WebSockets).
        </p>
      </InfoCard>
    </div>
  </div>
);

const ScalabilityChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Scalability & Load Balancing</h2>
    
    <TheorySection title="Horizontal vs. Vertical Scaling">
      <p>
        <strong>Vertical Scaling (Scaling Up)</strong> means adding more power (CPU, RAM) to an existing machine. 
        <strong>Horizontal Scaling (Scaling Out)</strong> means adding more machines to your pool of resources.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Scaling Up (Vertical)">
          <p className="text-xs text-zinc-600">
            <strong>Pros:</strong> Simple, no code changes needed. <strong>Cons:</strong> Hard limit on hardware, single point of failure, downtime during upgrade.
          </p>
        </InfoCard>
        <InfoCard title="Scaling Out (Horizontal)">
          <p className="text-xs text-zinc-600">
            <strong>Pros:</strong> Infinite scale, high availability, no downtime. <strong>Cons:</strong> Requires load balancing, complex session management, distributed state.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Auto-scaling & Elasticity">
      <p>
        <strong>Elasticity</strong> is the ability of a system to grow and shrink automatically based on demand. 
        <strong>Auto-scaling</strong> is the mechanism that triggers this growth (e.g., "If CPU {">"} 70%, add 2 more instances").
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Load Balancers">
        <p className="text-sm text-zinc-700">
          A load balancer acts as a "traffic cop" sitting in front of your servers and routing client requests 
          across all servers capable of fulfilling those requests in a manner that maximizes speed and capacity utilization.
        </p>
      </InfoCard>
      <InfoCard title="Algorithms">
        <ul className="text-xs space-y-2 text-zinc-600">
          <li>• <strong>Round Robin:</strong> Requests are distributed sequentially.</li>
          <li>• <strong>Least Connections:</strong> New requests go to the server with the fewest active connections.</li>
          <li>• <strong>IP Hash:</strong> The IP address of the client is used to determine which server receives the request.</li>
        </ul>
      </InfoCard>
    </div>

    <DiagramContainer caption="Load Balancing: Distributing traffic across multiple server instances.">
      <div className="flex flex-col items-center gap-8">
        <div className="flex gap-4">
          <Monitor className="w-6 h-6 text-zinc-400" />
          <Monitor className="w-6 h-6 text-zinc-400" />
          <Monitor className="w-6 h-6 text-zinc-400" />
        </div>
        <ChevronRight className="w-6 h-6 text-zinc-400 rotate-90" />
        <div className="p-4 bg-zinc-900 text-white rounded-lg font-bold text-xs">LOAD BALANCER</div>
        <div className="flex gap-8">
          <div className="flex flex-col items-center gap-2">
            <Server className="w-8 h-8 text-zinc-900" />
            <span className="text-[8px] font-mono">Server 1</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Server className="w-8 h-8 text-zinc-900" />
            <span className="text-[8px] font-mono">Server 2</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Server className="w-8 h-8 text-zinc-900" />
            <span className="text-[8px] font-mono">Server 3</span>
          </div>
        </div>
      </div>
    </DiagramContainer>
  </div>
);

const CachingChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Caching Strategies</h2>
    
    <TheorySection title="Top 8 Cache Eviction Strategies">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {[
          { t: "LRU", d: "Least Recently Used. Evicts items not used for the longest time." },
          { t: "MRU", d: "Most Recently Used. Evicts items used most recently." },
          { t: "LFU", d: "Least Frequently Used. Evicts items with lowest access count." },
          { t: "FIFO", d: "First In First Out. Evicts the oldest items first." },
          { t: "SLRU", d: "Segmented LRU. Probationary vs. Protected segments." },
          { t: "TTL", d: "Time-to-Live. Items expire after a fixed duration." },
          { t: "RR", d: "Random Replacement. Randomly selects items to evict." },
          { t: "2-Tier", d: "Two-Tiered. In-memory layer + Distributed layer." }
        ].map((s, i) => (
          <div key={i} className="p-3 bg-zinc-50 border border-zinc-100 rounded-lg">
            <p className="font-bold text-[10px] mb-1">{s.t}</p>
            <p className="text-[9px] text-zinc-500 leading-tight">{s.d}</p>
          </div>
        ))}
      </div>
    </TheorySection>

    <TheorySection title="The Power of Caching: Speed vs. Freshness">
      <p>
        Caching is the process of storing copies of data in a temporary storage location (cache) 
        so that they can be accessed more quickly. The trade-off is always between <strong>Speed</strong> and <strong>Data Freshness</strong>.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Cache Hit</p>
          <p className="text-[10px] text-zinc-500">Data found in cache. Fast response.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Cache Miss</p>
          <p className="text-[10px] text-zinc-500">Data not in cache. Must fetch from source (slow).</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">TTL</p>
          <p className="text-[10px] text-zinc-500">Time To Live. How long data stays in cache before expiring.</p>
        </div>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <InfoCard title="Browser Cache">
        <p className="text-xs text-zinc-600">Stores static assets (HTML, CSS, JS, Images) locally in the user's browser.</p>
      </InfoCard>
      <InfoCard title="CDN (Content Delivery Network)">
        <p className="text-xs text-zinc-600">Distributed servers that cache content closer to the user's geographical location.</p>
      </InfoCard>
      <InfoCard title="Server-side Cache">
        <p className="text-xs text-zinc-600">Caches database queries or rendered pages (Redis, Memcached).</p>
      </InfoCard>
    </div>

    <TheorySection title="Cache Invalidation">
      <p>
        "There are only two hard things in Computer Science: cache invalidation and naming things." 
        — Phil Karlton.
      </p>
      <p>
        Strategies include: <strong>Write-through</strong> (update cache and DB simultaneously), 
        <strong>Write-around</strong> (write to DB only), and <strong>Write-back</strong> (update cache first, then DB later).
      </p>
    </TheorySection>
  </div>
);

const CloudComputingChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Cloud Computing Models</h2>
    
    <TheorySection title="The Cloud Stack: IaaS, PaaS, SaaS, FaaS">
      <p>
        Cloud computing is the on-demand availability of computer system resources, especially data storage and computing power, 
        without direct active management by the user.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Public vs. Private vs. Hybrid">
          <p className="text-xs text-zinc-600">
            <strong>Public:</strong> Resources shared across multiple customers (AWS, GCP). 
            <strong>Private:</strong> Dedicated resources for a single organization. 
            <strong>Hybrid:</strong> A mix of both, often for compliance or legacy reasons.
          </p>
        </InfoCard>
        <InfoCard title="Multi-Cloud Strategy">
          <p className="text-xs text-zinc-600">
            Using multiple cloud providers to avoid vendor lock-in and increase resilience. Adds complexity but reduces risk.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <InfoCard title="IaaS">
        <p className="font-bold text-xs mb-1">Infrastructure as a Service</p>
        <p className="text-[10px] text-zinc-600">Virtual machines, storage, networks (AWS EC2, Azure VMs).</p>
      </InfoCard>
      <InfoCard title="PaaS">
        <p className="font-bold text-xs mb-1">Platform as a Service</p>
        <p className="text-[10px] text-zinc-600">Frameworks and tools for building apps (Heroku, Google App Engine).</p>
      </InfoCard>
      <InfoCard title="SaaS">
        <p className="font-bold text-xs mb-1">Software as a Service</p>
        <p className="text-[10px] text-zinc-600">Finished software products (Gmail, Slack, Salesforce).</p>
      </InfoCard>
      <InfoCard title="Serverless (FaaS)">
        <p className="font-bold text-xs mb-1">Function as a Service</p>
        <p className="text-[10px] text-zinc-600">Execute code in response to events (AWS Lambda, Google Cloud Functions).</p>
      </InfoCard>
    </div>

    <DiagramContainer caption="Responsibility Shift: From On-Premise to Serverless.">
      <div className="w-full space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-24 text-[10px] font-bold">On-Premise</div>
          <div className="flex-1 h-4 bg-zinc-900 rounded"></div>
          <div className="text-[8px] text-zinc-400 italic">You manage everything</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-24 text-[10px] font-bold">IaaS</div>
          <div className="w-1/3 h-4 bg-zinc-400 rounded"></div>
          <div className="flex-1 h-4 bg-zinc-900 rounded"></div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-24 text-[10px] font-bold">PaaS</div>
          <div className="w-2/3 h-4 bg-zinc-400 rounded"></div>
          <div className="flex-1 h-4 bg-zinc-900 rounded"></div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-24 text-[10px] font-bold">Serverless</div>
          <div className="w-5/6 h-4 bg-zinc-400 rounded"></div>
          <div className="flex-1 h-4 bg-zinc-900 rounded"></div>
          <div className="text-[8px] text-zinc-400 italic">Cloud manages almost everything</div>
        </div>
      </div>
    </DiagramContainer>
  </div>
);

const MonitoringChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Monitoring & Logging</h2>
    
    <TheorySection title="The Three Pillars of Observability: Metrics, Logs, Traces">
      <p>
        Observability is a measure of how well internal states of a system can be inferred from knowledge of its external outputs.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Metrics</p>
          <p className="text-[10px] text-zinc-500">Numeric data measured over time. Great for alerting and dashboards.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Logs</p>
          <p className="text-[10px] text-zinc-500">Immutable records of discrete events. Essential for debugging specific issues.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Traces</p>
          <p className="text-[10px] text-zinc-500">Records of the path of a request through a distributed system.</p>
        </div>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <InfoCard title="Metrics">
        <p className="text-xs text-zinc-600">Aggregated data over time (CPU usage, request count, error rate). Tools: Prometheus, Grafana.</p>
      </InfoCard>
      <InfoCard title="Logging">
        <p className="text-xs text-zinc-600">Discrete events that happened in the system. Tools: ELK Stack (Elasticsearch, Logstash, Kibana).</p>
      </InfoCard>
      <InfoCard title="Tracing">
        <p className="text-xs text-zinc-600">Following a request as it moves through multiple services. Tools: Jaeger, Zipkin.</p>
      </InfoCard>
    </div>

    <TheorySection title="SLA, SLO & Error Budgets">
      <p>
        <strong>SLA (Service Level Agreement):</strong> The contract with your users (e.g., 99.9% uptime). 
        <strong>SLO (Service Level Objective):</strong> Your internal target (e.g., 99.95% uptime). 
        <strong>Error Budget:</strong> The difference between 100% and your SLO. If you have budget left, you can deploy risky features. If not, you must focus on stability.
      </p>
    </TheorySection>

    <TheorySection title="Resilience: Timeouts & Retries">
      <p>
        Systems fail. Resilience is how you handle those failures.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Timeouts</p>
          <p className="text-xs text-zinc-500">Never wait indefinitely for a response. Set a limit to prevent resource exhaustion.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Exponential Backoff</p>
          <p className="text-xs text-zinc-500">When retrying a failed request, wait longer between each attempt (1s, 2s, 4s, 8s...).</p>
        </div>
      </div>
    </TheorySection>

    <InfoCard title="The Golden Signals" className="bg-zinc-900 text-white border-none">
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[10px] font-mono">
        <li className="p-2 border border-zinc-700 rounded">LATENCY<br/>Time to service a request</li>
        <li className="p-2 border border-zinc-700 rounded">TRAFFIC<br/>Demand on the system</li>
        <li className="p-2 border border-zinc-700 rounded">ERRORS<br/>Rate of failed requests</li>
        <li className="p-2 border border-zinc-700 rounded">SATURATION<br/>How "full" your service is</li>
      </ul>
    </InfoCard>
  </div>
);

const BackgroundJobsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Background Jobs & Messaging</h2>
    
    <TheorySection title="The 'Off-Main-Thread' Strategy: Decoupling Tasks">
      <p>
        Any task that takes more than 100ms or is not critical for the immediate response should be moved to a <strong>Background Job</strong>. 
        This keeps the main application thread responsive and improves the user experience.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Producer</p>
          <p className="text-[10px] text-zinc-500">The application that creates and sends the job to the queue.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Queue</p>
          <p className="text-[10px] text-zinc-500">The temporary storage for jobs waiting to be processed.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Consumer (Worker)</p>
          <p className="text-[10px] text-zinc-500">The service that pulls jobs from the queue and executes them.</p>
        </div>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Message Brokers">
        <div className="space-y-4">
          <div className="p-3 bg-zinc-50 rounded border border-zinc-100">
            <p className="font-bold text-xs">RabbitMQ / BullMQ</p>
            <p className="text-[10px] text-zinc-500">Reliable task queues. BullMQ is excellent for Node.js environments using Redis.</p>
          </div>
          <div className="p-3 bg-zinc-900 text-white rounded">
            <p className="font-bold text-xs">Apache Kafka</p>
            <p className="text-[10px] text-zinc-300">High-throughput event streaming. Used for complex data pipelines and real-time analytics.</p>
          </div>
        </div>
      </InfoCard>
      
      <InfoCard title="Job Types">
        <ul className="text-sm space-y-3 text-zinc-600">
          <li>• <strong>Event-driven:</strong> Triggered by an action (e.g., User signed up -{">"} Send welcome email).</li>
          <li>• <strong>Scheduled (Cron):</strong> Runs at specific intervals (e.g., Generate daily reports at 2 AM).</li>
          <li>• <strong>Heavy Lift:</strong> Image processing, video transcoding, or large data migrations.</li>
        </ul>
      </InfoCard>
    </div>

    <DiagramContainer caption="The Job Lifecycle: A request triggers a job, which is placed in a queue and processed by a worker.">
      <div className="flex items-center gap-12">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 bg-zinc-200 rounded-full flex items-center justify-center mb-2"><Monitor className="w-6 h-6" /></div>
          <span className="text-[10px] font-mono">App</span>
        </div>
        <div className="w-12 h-px bg-zinc-300 relative">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-zinc-300 rotate-45"></div>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-zinc-900 rounded-lg flex items-center justify-center text-white mb-2 font-mono text-xs">QUEUE</div>
          <span className="text-[10px] font-mono italic">Redis/Rabbit</span>
        </div>
        <div className="w-12 h-px bg-zinc-300 relative">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-zinc-300 rotate-45"></div>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 bg-zinc-200 rounded-full flex items-center justify-center mb-2"><Cpu className="w-6 h-6" /></div>
          <span className="text-[10px] font-mono">Worker</span>
        </div>
      </div>
    </DiagramContainer>
  </div>
);

const TimeAndI18nChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Time & Internationalization</h2>
    
    <TheorySection title="The UTC Standard">
      <p>
        <strong>Rule #1:</strong> Always store dates and times in <strong>UTC</strong> (Coordinated Universal Time) in your database. 
        Convert to the user's local timezone only at the presentation layer.
      </p>
      <p>
        Timezone management is more delicate than translation. A wrong timezone can lead to data corruption or business logic failures (e.g., a sale ending too early).
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Internationalization (i18n)">
        <p className="text-sm text-zinc-700 mb-4">
          Beyond just translating strings, i18n involves managing:
        </p>
        <ul className="text-xs space-y-2 text-zinc-500">
          <li>• <strong>Currency:</strong> Formatting symbols and decimal places.</li>
          <li>• <strong>Date Formats:</strong> DD/MM/YYYY vs MM/DD/YYYY.</li>
          <li>• <strong>RTL Support:</strong> Right-to-Left layout for languages like Arabic or Hebrew.</li>
        </ul>
      </InfoCard>
      
      <InfoCard title="The Epoch / Unix Timestamp">
        <p className="text-sm text-zinc-700">
          Storing time as an <strong>Integer</strong> (seconds since Jan 1, 1970) is the most robust way to handle time calculations across different systems and languages.
        </p>
      </InfoCard>
    </div>

    <InfoCard title="Timezone Best Practices" className="bg-zinc-900 text-white border-none">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[10px] font-mono">
        <div className="p-3 border border-zinc-700 rounded">
          <p className="font-bold mb-2">STORAGE</p>
          <p className="text-zinc-400">Always UTC. Use ISO 8601 strings or Unix timestamps.</p>
        </div>
        <div className="p-3 border border-zinc-700 rounded">
          <p className="font-bold mb-2">LOGIC</p>
          <p className="text-zinc-400">Perform all calculations in UTC to avoid DST (Daylight Saving Time) bugs.</p>
        </div>
        <div className="p-3 border border-zinc-700 rounded">
          <p className="font-bold mb-2">DISPLAY</p>
          <p className="text-zinc-400">Format using the client's locale and timezone (Intl.DateTimeFormat).</p>
        </div>
      </div>
    </InfoCard>
  </div>
);

const FrontendDeepDiveChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Frontend Deep Dive</h2>
    
    <TheorySection title="Rendering Patterns: CSR, SSR, SSG, ISR">
      <p>
        Choosing the right rendering pattern is critical for performance and SEO.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm">CSR</p>
          <p className="text-[10px] text-zinc-500">Client-Side Rendering. Fast transitions, poor initial SEO. Best for dashboards.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm">SSR</p>
          <p className="text-[10px] text-zinc-500">Server-Side Rendering. Great SEO, slower TTFB. Best for dynamic content.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm">SSG</p>
          <p className="text-[10px] text-zinc-500">Static Site Generation. Fastest, but data can be stale. Best for blogs.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm">ISR</p>
          <p className="text-[10px] text-zinc-500">Incremental Static Regeneration. Best of both worlds. Fresh data + speed.</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="The Virtual DOM & Reconciliation">
      <p>
        Frameworks like React use a <strong>Virtual DOM</strong> to optimize updates. When state changes, a new VDOM is created, compared with the old one (Diffing), and only the necessary changes are applied to the real DOM (Patching).
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="State Management">
        <p className="text-sm text-zinc-700 mb-4">
          Don't reach for Redux immediately. Follow the state ladder:
        </p>
        <ul className="text-xs space-y-2 text-zinc-500">
          <li>• <strong>Local State:</strong> <code>useState</code> / <code>useReducer</code>.</li>
          <li>• <strong>Lifted State:</strong> Passing props to siblings.</li>
          <li>• <strong>Context API:</strong> For global, low-frequency updates (theming, auth).</li>
          <li>• <strong>External Stores:</strong> Zustand, Redux, Recoil for complex, high-frequency state.</li>
        </ul>
      </InfoCard>
      
      <InfoCard title="Frontend Performance">
        <ul className="text-sm space-y-3 text-zinc-600">
          <li>• <strong>Code Splitting:</strong> <code>React.lazy</code> and dynamic imports.</li>
          <li>• <strong>Image Optimization:</strong> WebP, responsive sizes, lazy loading.</li>
          <li>• <strong>Bundle Analysis:</strong> Identify heavy dependencies (e.g., moment.js).</li>
        </ul>
      </InfoCard>
    </div>
  </div>
);

const DevOpsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">DevOps & CI/CD</h2>
    
    <TheorySection title="GitOps: Git as the Source of Truth">
      <p>GitOps is a shift in how infrastructure is managed, using Git as the central hub for automating the entire lifecycle.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Key Features">
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Declarative:</strong> Describe the desired state in Git.</li>
            <li>• <strong>Automated Delivery:</strong> Git-triggered deployments.</li>
            <li>• <strong>Immutable Infra:</strong> Changes via Git, not manual.</li>
            <li>• <strong>Observability:</strong> Monitor actual vs. desired state.</li>
          </ul>
        </InfoCard>
        <InfoCard title="The Workflow">
          <p className="text-xs text-zinc-600 leading-relaxed">Code Ready {"->"} Push to Git {"->"} GitHub Actions (CI) {"->"} Image Registry {"->"} Argo CD (CD Sync) {"->"} Deployment (Dev/Test/Prod).</p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Infrastructure as Code (IaC)">
      <p>
        IaC is the management of infrastructure (networks, virtual machines, load balancers, and connection topology) in a descriptive model, using the same versioning as the DevOps team uses for source code.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <InfoCard title="Terraform (Declarative)">
          <p className="text-xs text-zinc-600 mb-4">Define the <strong>desired state</strong>. Terraform handles the "how" to get there. Cloud-agnostic.</p>
          <div className="p-2 bg-zinc-50 border border-zinc-100 rounded text-[9px] font-mono whitespace-pre">
            resource "aws_instance" "web" {"{"}<br/>
            {"  "}ami = "ami-0c55b159cbfafe1f0"<br/>
            {"  "}instance_type = "t2.micro"<br/>
            {"}"}
          </div>
        </InfoCard>
        <InfoCard title="Ansible (Imperative/Config)">
          <p className="text-xs text-zinc-600 mb-4">Focuses on <strong>configuration management</strong>. Great for setting up software inside the machines.</p>
          <div className="p-2 bg-zinc-50 border border-zinc-100 rounded text-[9px] font-mono whitespace-pre">
            - name: Install Nginx<br/>
            {"  "}apt: name=nginx state=latest
          </div>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Observability: The Three Pillars">
      <p>
        Observability is the ability to measure the internal state of a system by examining its outputs.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="p-4 bg-white border border-zinc-200 rounded-xl">
          <h4 className="font-bold text-xs mb-1 italic">Metrics</h4>
          <p className="text-[10px] text-zinc-500">Aggregated data over time (e.g., CPU usage, Error Rate). Use <strong>Prometheus</strong>.</p>
        </div>
        <div className="p-4 bg-white border border-zinc-200 rounded-xl">
          <h4 className="font-bold text-xs mb-1 italic">Logging</h4>
          <p className="text-[10px] text-zinc-500">Discrete events (e.g., "User X logged in"). Use <strong>ELK Stack</strong> or <strong>Loki</strong>.</p>
        </div>
        <div className="p-4 bg-white border border-zinc-200 rounded-xl">
          <h4 className="font-bold text-xs mb-1 italic">Tracing</h4>
          <p className="text-[10px] text-zinc-500">The journey of a single request across services. Use <strong>Jaeger</strong> or <strong>Zipkin</strong>.</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="The CI/CD Pipeline">
      <p>
        Continuous Integration and Continuous Deployment automate the path from code to production.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="CI (Continuous Integration)">
          <p className="text-xs text-zinc-600">
            Developers merge their changes back to the main branch as often as possible. Each merge is verified by an automated build and test.
          </p>
        </InfoCard>
        <InfoCard title="CD (Continuous Deployment)">
          <p className="text-xs text-zinc-600">
            Every change that passes all stages of your production pipeline is released to your customers. There is no human intervention.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <DiagramContainer caption="A typical CI/CD flow: Commit -> Test -> Build -> Deploy.">
      <div className="flex items-center gap-8">
        <div className="p-3 bg-zinc-100 rounded border border-zinc-200 text-[10px] font-mono">COMMIT</div>
        <ArrowRight className="w-4 h-4 text-zinc-300" />
        <div className="p-3 bg-zinc-100 rounded border border-zinc-200 text-[10px] font-mono">TEST (LINT/UNIT)</div>
        <ArrowRight className="w-4 h-4 text-zinc-300" />
        <div className="p-3 bg-zinc-900 text-white rounded border border-zinc-800 text-[10px] font-mono">BUILD (DOCKER)</div>
        <ArrowRight className="w-4 h-4 text-zinc-300" />
        <div className="p-3 bg-zinc-100 rounded border border-zinc-200 text-[10px] font-mono">DEPLOY (K8S/CLOUD)</div>
      </div>
    </DiagramContainer>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <InfoCard title="Docker">
        <p className="text-xs text-zinc-600">"It works on my machine" is solved by containerization. Package your app with its environment.</p>
      </InfoCard>
      <InfoCard title="Kubernetes">
        <p className="text-xs text-zinc-600">Orchestration for containers. Handles scaling, self-healing, and service discovery.</p>
      </InfoCard>
      <InfoCard title="IaC (Terraform)">
        <p className="text-xs text-zinc-600">Infrastructure as Code. Define your servers, databases, and networks in version-controlled files.</p>
      </InfoCard>
    </div>
  </div>
);

const SoftSkillsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Soft Skills & Culture</h2>
    
    <TheorySection title="The Human Side of Engineering: Beyond the Code">
      <p>
        Coding is only 50% of the job. The rest is communication, collaboration, and empathy. As you grow, your ability to influence others becomes more important than your ability to write code.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Effective Communication">
          <p className="text-xs text-zinc-600">
            Learn to explain technical concepts to non-technical stakeholders. Use analogies, avoid jargon, and focus on the "why" and the "impact".
          </p>
        </InfoCard>
        <InfoCard title="Empathy in Engineering">
          <p className="text-xs text-zinc-600">
            Understand that your code will be read and maintained by others. Write code for humans first, machines second.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Code Reviews">
        <p className="text-sm text-zinc-700 mb-4">
          CRs are for learning, not for ego. 
        </p>
        <ul className="text-xs space-y-2 text-zinc-500">
          <li>• <strong>Be Kind:</strong> Critique the code, not the person.</li>
          <li>• <strong>Be Clear:</strong> Explain <em>why</em> a change is requested.</li>
          <li>• <strong>Be Timely:</strong> Don't let PRs sit for days.</li>
        </ul>
      </InfoCard>
      
      <InfoCard title="Technical Debt">
        <p className="text-sm text-zinc-700">
          Debt is not always bad. It's a tool to move fast. But like financial debt, it must be managed and repaid before the "interest" (complexity) makes development impossible.
        </p>
      </InfoCard>
    </div>

    <InfoCard title="Documentation" className="bg-zinc-900 text-white border-none">
      <p className="text-sm font-serif italic opacity-80 mb-4">"If it's not documented, it doesn't exist."</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] font-mono">
        <div className="p-3 border border-zinc-700 rounded">
          <p className="font-bold mb-1">README.md</p>
          <p className="text-zinc-400">How to run, test, and deploy the project.</p>
        </div>
        <div className="p-3 border border-zinc-700 rounded">
          <p className="font-bold mb-1">ADRs</p>
          <p className="text-zinc-400">Architecture Decision Records. Why we chose X over Y.</p>
        </div>
      </div>
    </InfoCard>
  </div>
);

const CareerGrowthChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Career Growth</h2>
    
    <TheorySection title="The Junior to Senior Path: Increasing Impact">
      <p>
        Growth is not just about learning more languages. It's about increasing your <strong>Impact</strong> and <strong>Autonomy</strong>. It's moving from "how" to "what" to "why".
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="T-Shaped Skills">
          <p className="text-xs text-zinc-600">
            Have a broad understanding of many areas (the top of the T) and deep expertise in one or two (the vertical stem).
          </p>
        </InfoCard>
        <InfoCard title="The Staff Engineer">
          <p className="text-xs text-zinc-600">
            Beyond Senior, the Staff level focuses on cross-team impact, technical strategy, and solving the organization's most complex problems.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="p-6 bg-white border border-zinc-200 rounded-2xl">
        <p className="font-mono text-[10px] text-zinc-400 mb-2">LEVEL 01</p>
        <p className="font-bold text-lg mb-2">Junior</p>
        <p className="text-xs text-zinc-500">Focus: Execution. Completing well-defined tasks with guidance.</p>
      </div>
      <div className="p-6 bg-white border border-zinc-200 rounded-2xl">
        <p className="font-mono text-[10px] text-zinc-400 mb-2">LEVEL 02</p>
        <p className="font-bold text-lg mb-2">Mid-Level</p>
        <p className="text-xs text-zinc-500">Focus: Autonomy. Owning features from design to deployment.</p>
      </div>
      <div className="p-6 bg-zinc-900 text-white rounded-2xl">
        <p className="font-mono text-[10px] text-zinc-400 mb-2">LEVEL 03</p>
        <p className="font-bold text-lg mb-2">Senior</p>
        <p className="text-xs text-zinc-300">Focus: Impact. Mentoring others, system design, and solving ambiguous problems.</p>
      </div>
    </div>

    <InfoCard title="Learning How to Learn">
      <p className="text-sm text-zinc-700">
        The tech landscape changes every 2 years. Your most valuable skill is the ability to quickly grasp new concepts and apply them. Build a "Second Brain" (Obsidian, Notion) to store your knowledge.
      </p>
    </InfoCard>
  </div>
);

const ModernWebAPIsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Modern Web APIs</h2>
    
    <TheorySection title="Beyond the DOM: The Browser as a Platform">
      <p>
        The browser is now a powerful application platform, offering APIs that were previously reserved for native apps. This allows for complex, high-performance web applications.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Web Workers">
          <p className="text-xs text-zinc-600">
            Run heavy computations in a background thread, keeping the UI responsive. Essential for data processing and complex UI logic.
          </p>
        </InfoCard>
        <InfoCard title="IndexedDB">
          <p className="text-xs text-zinc-600">
            A low-level API for client-side storage of significant amounts of structured data. Much more powerful than localStorage.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Service Workers & PWA">
        <p className="text-sm text-zinc-700 mb-4">
          Enable offline support, push notifications, and background sync.
        </p>
        <div className="p-3 bg-zinc-50 rounded border border-zinc-100 font-mono text-[10px]">
          navigator.serviceWorker.register('/sw.js');
        </div>
      </InfoCard>
      
      <InfoCard title="WebAssembly (Wasm)">
        <p className="text-sm text-zinc-700">
          Run high-performance code (C++, Rust, Go) in the browser at near-native speed. Essential for video editing, games, and heavy computations.
        </p>
      </InfoCard>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <InfoCard title="WebRTC">
        <p className="text-xs text-zinc-600">Real-time audio/video communication directly between browsers.</p>
      </InfoCard>
      <InfoCard title="WebGL / WebGPU">
        <p className="text-xs text-zinc-600">Hardware-accelerated 2D and 3D graphics.</p>
      </InfoCard>
      <InfoCard title="Web Sockets">
        <p className="text-xs text-zinc-600">Persistent, bidirectional communication channel.</p>
      </InfoCard>
    </div>
  </div>
);

const DatabaseDeepDive2Chapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Database Deep Dive (Part 2)</h2>
    
    <TheorySection title="ACID vs. BASE: Consistency Trade-offs">
      <p className="mb-6">
        Choosing between ACID and BASE is a fundamental decision in database architecture, balancing consistency against availability and scale.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="font-bold text-lg">ACID (SQL)</h4>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Atomicity, Consistency, Isolation, Durability. Guaranteed data integrity. Best for financial systems and applications where data accuracy is paramount.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-lg">BASE (NoSQL)</h4>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Basically Available, Soft state, Eventual consistency. Prioritizes availability and scale over immediate consistency. Best for social media, analytics, and high-traffic web apps.
          </p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="The CAP Theorem: The Distributed Dilemma">
      <p className="mb-6">
        In a distributed system, you can only have two out of three: <strong>Consistency</strong>, <strong>Availability</strong>, and <strong>Partition Tolerance</strong>. Since network partitions (P) are inevitable in distributed systems, the real choice is between C and A.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">CP (Consistency + Partition Tolerance)</p>
          <p className="text-[10px] text-zinc-500">System returns an error if consistency cannot be guaranteed. (e.g., MongoDB, HBase).</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">AP (Availability + Partition Tolerance)</p>
          <p className="text-[10px] text-zinc-500">System returns the most recent version of data, even if it might be stale. (e.g., Cassandra, DynamoDB).</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">CA (Consistency + Availability)</p>
          <p className="text-[10px] text-zinc-500">Not possible in a distributed system, as it cannot handle network partitions. (e.g., Single-node SQL).</p>
        </div>
      </div>
      <DiagramContainer caption="The CAP Triangle: Choose your trade-off based on your system's needs.">
        <div className="relative w-48 h-48 border-2 border-zinc-300 rounded-full flex items-center justify-center">
          <div className="absolute top-0 -translate-y-1/2 bg-white px-2 font-bold">C</div>
          <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 bg-white px-2 font-bold">A</div>
          <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 bg-white px-2 font-bold">P</div>
          <span className="text-[10px] font-mono text-zinc-400">PICK TWO</span>
        </div>
      </DiagramContainer>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Sharding">
        <p className="text-sm text-zinc-700">
          Splitting a large database into smaller, faster, more easily managed parts called data shards.
        </p>
      </InfoCard>
      <InfoCard title="Replication">
        <p className="text-sm text-zinc-700">
          Copying data from one database server to another to improve availability and read performance (Read Replicas).
        </p>
      </InfoCard>
    </div>
  </div>
);

const MicroservicesChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Microservices vs. Monoliths</h2>
    
    <TheorySection title="The Architectural Choice: Monolith vs. Microservices">
      <p>
        A <strong>Monolith</strong> is a single, unified unit. <strong>Microservices</strong> are a collection of small, autonomous services. The choice depends on team size, complexity, and scaling needs.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="The Monolith (Simple)">
          <p className="text-xs text-zinc-600">
            <strong>Pros:</strong> Easy to develop, test, and deploy. Shared memory. <strong>Cons:</strong> Hard to scale parts, slow build times, single point of failure. Best for small teams and early-stage startups.
          </p>
        </InfoCard>
        <InfoCard title="Microservices (Complex)">
          <p className="text-xs text-zinc-600">
            <strong>Pros:</strong> Independent scaling, technology diversity, fault isolation. <strong>Cons:</strong> Network latency, distributed data, operational complexity. Best for large organizations and high-scale systems.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Communication Patterns: Sync vs. Async">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Synchronous (HTTP/gRPC)">
          <p className="text-xs text-zinc-600">Direct request-response. Simple but can lead to cascading failures. Best for real-time needs. Use <strong>Circuit Breakers</strong> to prevent system-wide crashes.</p>
        </InfoCard>
        <InfoCard title="Asynchronous (Message Queues)">
          <p className="text-xs text-zinc-600">Decoupled communication via RabbitMQ or Kafka. High resilience. Best for background tasks. Use <strong>Dead Letter Queues</strong> for failed messages.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="API Gateway">
        <p className="text-sm text-zinc-700">
          The entry point for all clients. It routes requests, handles authentication, and can perform response aggregation.
        </p>
      </InfoCard>
      <InfoCard title="Service Discovery">
        <p className="text-sm text-zinc-700">
          How services find each other in a dynamic network (e.g., Consul, Eureka).
        </p>
      </InfoCard>
    </div>

    <TheorySection title="The Saga Pattern">
      <p>
        Managing transactions across multiple services. Since we can't use traditional ACID transactions, we use a sequence of local transactions. If one fails, we execute <strong>Compensating Transactions</strong> to undo the previous steps.
      </p>
    </TheorySection>
  </div>
);

const AuthDeepDiveChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Authentication Deep Dive</h2>
    
    <TheorySection title="OAuth 2.0 Flows: The Right Tool for the Job">
      <div className="space-y-6">
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Authorization Code Flow</p>
          <p className="text-xs text-zinc-500">Most secure. Used for web and mobile apps. Involves a client secret and a redirect URI.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Client Credentials Flow</p>
          <p className="text-xs text-zinc-500">Machine-to-machine communication. No user involved. Used for backend services.</p>
        </div>
        <div className="p-4 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">PKCE (Proof Key for Code Exchange)</p>
          <p className="text-xs text-zinc-500">Extension for mobile and SPA apps to prevent code interception attacks. Replaces the client secret.</p>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="JWT: Anatomy of a Token">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">Header</p>
          <p className="text-[10px] text-zinc-500">Algorithm (e.g., HS256, RS256) and token type (JWT).</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">Payload</p>
          <p className="text-[10px] text-zinc-500">Claims (user info, expiration, issuer, audience).</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs">Signature</p>
          <p className="text-[10px] text-zinc-500">Used to verify the token hasn't been tampered with. Created using the header, payload, and a secret.</p>
        </div>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="OIDC (OpenID Connect)">
        <p className="text-sm text-zinc-700">
          An identity layer on top of OAuth 2.0. It provides an <code>ID Token</code> containing user profile information.
        </p>
      </InfoCard>
      <InfoCard title="SAML">
        <p className="text-sm text-zinc-700">
          XML-based standard for exchanging authentication and authorization data. Common in Enterprise SSO.
        </p>
      </InfoCard>
    </div>
  </div>
);

const AiEngineeringChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">AI in Engineering</h2>
    
    <TheorySection title="The AI-Augmented Developer: Productivity & Quality">
      <p>
        AI is not replacing developers; it's giving them superpowers. From code completion to automated testing, AI is transforming every stage of the SDLC. It's about <strong>Augmentation</strong>, not <strong>Automation</strong>.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Coding Assistants">
          <p className="text-xs text-zinc-600">
            Tools like GitHub Copilot, Cursor, and Tabnine provide real-time code suggestions, boilerplate generation, and refactoring help. They excel at repetitive tasks.
          </p>
        </InfoCard>
        <InfoCard title="AI-Powered Testing">
          <p className="text-xs text-zinc-600">
            Automatically generating unit tests, edge cases, and even identifying potential security vulnerabilities in your code. AI can find bugs humans miss.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Prompt Engineering for Devs">
        <ul className="text-xs space-y-2 text-zinc-500">
          <li>• <strong>Context is King:</strong> Provide code snippets and error logs.</li>
          <li>• <strong>Few-Shot Prompting:</strong> Give examples of the desired output.</li>
          <li>• <strong>Chain of Thought:</strong> Ask the AI to explain its reasoning step-by-step.</li>
        </ul>
      </InfoCard>
      
      <InfoCard title="Integrating AI APIs">
        <p className="text-sm text-zinc-700">
          Using LLMs (Gemini, GPT) via API to build intelligent features like summarization, translation, or code generation within your own apps.
        </p>
      </InfoCard>
    </div>

    <InfoCard title="Vector Databases" className="bg-zinc-900 text-white border-none">
      <p className="text-xs text-zinc-400">
        Essential for RAG (Retrieval-Augmented Generation). Stores data as high-dimensional vectors for semantic search. Tools: Pinecone, Milvus, Weaviate.
      </p>
    </InfoCard>
  </div>
);

const AccessibilityChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Accessibility (a11y)</h2>
    
    <TheorySection title="Web for Everyone: The Four Pillars of a11y">
      <p>
        Accessibility is not a feature; it's a fundamental right. An accessible web is a better web for everyone. We follow the <strong>POUR</strong> principles:
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs uppercase tracking-tighter">Perceivable</p>
          <p className="text-[10px] text-zinc-500">Information must be presentable to users in ways they can perceive.</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs uppercase tracking-tighter">Operable</p>
          <p className="text-[10px] text-zinc-500">User interface components and navigation must be operable.</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs uppercase tracking-tighter">Understandable</p>
          <p className="text-[10px] text-zinc-500">Information and the operation of the user interface must be understandable.</p>
        </div>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded">
          <p className="font-bold text-xs uppercase tracking-tighter">Robust</p>
          <p className="text-[10px] text-zinc-500">Content must be robust enough that it can be interpreted by a wide variety of user agents.</p>
        </div>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <InfoCard title="Semantic HTML">
        <p className="text-xs text-zinc-600">Use <code>&lt;button&gt;</code> for buttons, not <code>&lt;div onClick&gt;</code>. Screen readers rely on correct tags for context.</p>
      </InfoCard>
      <InfoCard title="ARIA Labels">
        <p className="text-xs text-zinc-600">Accessible Rich Internet Applications. Use <code>aria-label</code> and <code>aria-describedby</code> when HTML is not enough for complex widgets.</p>
      </InfoCard>
      <InfoCard title="Color Contrast">
        <p className="text-xs text-zinc-600">Ensure text is readable against its background. Aim for WCAG AA (4.5:1 ratio) for normal text.</p>
      </InfoCard>
    </div>

    <InfoCard title="Testing a11y">
      <ul className="text-sm space-y-3 text-zinc-600">
        <li>• <strong>Keyboard Navigation:</strong> Can you use the entire app with just the Tab key?</li>
        <li>• <strong>Screen Readers:</strong> Test with VoiceOver (Mac) or NVDA (Windows).</li>
        <li>• <strong>Automated Tools:</strong> Axe, Lighthouse, and browser extensions.</li>
      </ul>
    </InfoCard>
  </div>
);

const SystemDesignChapter = () => {
  const [selectedConcept, setSelectedConcept] = useState<number | null>(null);

  const concepts = [
    { 
      title: "Requirement Gathering", 
      icon: <ClipboardList className="w-5 h-5" />,
      details: "Clarify functional (what the system does) and non-functional (how it performs) requirements. Ask about DAU (Daily Active Users), read/write ratio, data retention, and latency targets. Define the scope to avoid 'feature creep'.",
      infographic: (
        <div className="flex items-center justify-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
              <Users className="w-6 h-6 text-zinc-400" />
            </div>
            <span className="text-[8px] uppercase tracking-widest text-zinc-500">User Needs</span>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-700" />
          <div className="flex flex-col gap-2">
            <div className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded text-[9px] font-mono">Functional</div>
            <div className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded text-[9px] font-mono">Non-Functional</div>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-700" />
          <div className="px-4 py-2 bg-zinc-100 text-zinc-900 rounded-lg font-bold text-[10px]">SYSTEM SCOPE</div>
        </div>
      ),
      terms: [
        { term: "DAU/MAU", definition: "Daily/Monthly Active Users. Key metrics for estimating scale." },
        { term: "Feature Creep", definition: "The tendency for requirements to expand beyond the original scope." },
        { term: "QPS", definition: "Queries Per Second. A measure of the load on the system." }
      ]
    },
    { 
      title: "System Architecture", 
      icon: <Layers className="w-5 h-5" />,
      details: "Choose between Monolithic, Microservices, or Serverless architectures. Define the high-level flow, communication protocols (REST, gRPC, GraphQL), and the overall tech stack (languages, frameworks).",
      infographic: (
        <div className="flex flex-col items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="w-full h-1 bg-zinc-800 rounded-full relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 bg-zinc-900 text-[8px] text-zinc-500">API GATEWAY</div>
          </div>
          <div className="grid grid-cols-3 gap-4 w-full">
            <div className="h-12 bg-zinc-800 border border-zinc-700 rounded flex items-center justify-center text-[8px] font-mono">SVC A</div>
            <div className="h-12 bg-zinc-800 border border-zinc-700 rounded flex items-center justify-center text-[8px] font-mono">SVC B</div>
            <div className="h-12 bg-zinc-800 border border-zinc-700 rounded flex items-center justify-center text-[8px] font-mono">SVC C</div>
          </div>
          <div className="w-24 h-8 bg-zinc-100 text-zinc-900 rounded flex items-center justify-center text-[10px] font-bold">DATABASE</div>
        </div>
      ),
      terms: [
        { term: "Monolith", definition: "A single, unified unit for software design." },
        { term: "Microservices", definition: "An architectural style that structures an application as a collection of services." },
        { term: "gRPC", definition: "A high-performance RPC framework using Protocol Buffers." }
      ]
    },
    { 
      title: "Data Design", 
      icon: <Database className="w-5 h-5" />,
      details: "Design the data schema. Choose between SQL (ACID, relational) and NoSQL (Scalability, flexible schema). Plan for data indexing, partitioning, and denormalization strategies for performance.",
      infographic: (
        <div className="grid grid-cols-2 gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="space-y-2">
            <p className="text-[8px] font-bold text-zinc-500 uppercase">SQL (Relational)</p>
            <div className="border border-zinc-700 rounded p-1 space-y-1">
              <div className="h-2 w-full bg-zinc-800 rounded-sm"></div>
              <div className="h-2 w-full bg-zinc-800 rounded-sm"></div>
              <div className="h-2 w-full bg-zinc-800 rounded-sm"></div>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[8px] font-bold text-zinc-500 uppercase">NoSQL (Document)</p>
            <div className="border border-zinc-700 rounded p-1">
              <div className="h-10 w-full bg-zinc-800 rounded-sm flex items-center justify-center text-[10px] text-zinc-600">{"{ ... }"}</div>
            </div>
          </div>
        </div>
      ),
      terms: [
        { term: "ACID", definition: "Atomicity, Consistency, Isolation, Durability. Standard for SQL." },
        { term: "BASE", definition: "Basically Available, Soft state, Eventual consistency. Standard for NoSQL." },
        { term: "Denormalization", definition: "Adding redundant data to improve read performance." }
      ]
    },
    { 
      title: "Domain Design", 
      icon: <Layout className="w-5 h-5" />,
      details: "Apply Domain-Driven Design (DDD). Define bounded contexts, entities, value objects, and aggregates. Ensure the software structure matches the business domain to reduce complexity.",
      infographic: (
        <div className="flex items-center justify-center p-4 bg-white/5 rounded-xl border border-white/10 relative h-32">
          <div className="w-20 h-20 rounded-full border-2 border-zinc-700 bg-zinc-800/50 flex items-center justify-center absolute left-1/4">
            <span className="text-[8px] font-bold">SALES</span>
          </div>
          <div className="w-20 h-20 rounded-full border-2 border-zinc-500 bg-zinc-700/50 flex items-center justify-center absolute right-1/4">
            <span className="text-[8px] font-bold">INVENTORY</span>
          </div>
          <div className="absolute bottom-2 text-[8px] text-zinc-500 uppercase tracking-widest">Bounded Contexts</div>
        </div>
      ),
      terms: [
        { term: "Aggregate", definition: "A cluster of domain objects that can be treated as a single unit." },
        { term: "Entity", definition: "An object defined by its identity rather than its attributes." },
        { term: "Value Object", definition: "An object that represents a descriptive aspect of the domain with no identity." }
      ]
    },
    { 
      title: "Scalability", 
      icon: <Scale className="w-5 h-5" />,
      details: "Plan for growth. Use Horizontal Scaling (adding more machines) over Vertical Scaling (bigger machines). Implement Load Balancing, Database Sharding, and Read Replicas.",
      infographic: (
        <div className="grid grid-cols-2 gap-8 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-16 bg-zinc-100 rounded border border-zinc-300"></div>
            <span className="text-[8px] text-zinc-500">VERTICAL</span>
          </div>
          <div className="flex flex-wrap gap-1 items-center justify-center">
            <div className="w-4 h-6 bg-zinc-800 border border-zinc-700 rounded"></div>
            <div className="w-4 h-6 bg-zinc-800 border border-zinc-700 rounded"></div>
            <div className="w-4 h-6 bg-zinc-800 border border-zinc-700 rounded"></div>
            <div className="w-4 h-6 bg-zinc-800 border border-zinc-700 rounded"></div>
            <span className="text-[8px] text-zinc-500 w-full text-center mt-2">HORIZONTAL</span>
          </div>
        </div>
      ),
      terms: [
        { term: "Sharding", definition: "Horizontal partitioning of data across multiple databases." },
        { term: "Read Replica", definition: "A copy of a database used to offload read traffic." },
        { term: "Load Balancer", definition: "A device that distributes network traffic across multiple servers." }
      ]
    },
    { 
      title: "Reliability", 
      icon: <ShieldCheck className="w-5 h-5" />,
      details: "Ensure the system works correctly under failure. Implement redundancy, fault tolerance, health checks, and automatic failover. Use 'Chaos Engineering' to test system resilience.",
      infographic: (
        <div className="flex items-center justify-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 bg-green-900/20 border border-green-900/50 rounded flex items-center justify-center">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            <span className="text-[8px] text-zinc-500">PRIMARY</span>
          </div>
          <div className="h-px w-8 bg-zinc-800"></div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 bg-zinc-800 border border-zinc-700 rounded flex items-center justify-center">
              <div className="w-2 h-2 bg-zinc-600 rounded-full"></div>
            </div>
            <span className="text-[8px] text-zinc-500">STANDBY</span>
          </div>
        </div>
      ),
      terms: [
        { term: "Failover", definition: "Automatic switching to a redundant or standby system upon failure." },
        { term: "Chaos Engineering", definition: "The discipline of experimenting on a system to build confidence in its capability to withstand turbulent conditions." },
        { term: "MTBF", definition: "Mean Time Between Failures. A measure of reliability." }
      ]
    },
    { 
      title: "Availability", 
      icon: <Infinity className="w-5 h-5" />,
      details: "Target 'High Availability' (e.g., 99.99%). Use Active-Active or Active-Passive configurations. Minimize Single Points of Failure (SPOF) and use multi-region deployments.",
      infographic: (
        <div className="p-4 bg-white/5 rounded-xl border border-white/10">
          <table className="w-full text-[10px] font-mono">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left py-1 text-zinc-500">NINES</th>
                <th className="text-right py-1 text-zinc-500">DOWNTIME/YR</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-1">99.9%</td>
                <td className="text-right py-1">8.77 hours</td>
              </tr>
              <tr className="text-zinc-100 font-bold">
                <td className="py-1">99.99%</td>
                <td className="text-right py-1">52.6 mins</td>
              </tr>
              <tr>
                <td className="py-1">99.999%</td>
                <td className="text-right py-1">5.26 mins</td>
              </tr>
            </tbody>
          </table>
        </div>
      ),
      terms: [
        { term: "SLA", definition: "Service Level Agreement. A commitment between a service provider and a client." },
        { term: "SPOF", definition: "Single Point of Failure. A part of a system that, if it fails, will stop the entire system from working." },
        { term: "Active-Active", definition: "A cluster configuration where all nodes are active and processing traffic." }
      ]
    },
    { 
      title: "Performance", 
      icon: <Zap className="w-5 h-5" />,
      details: "Optimize for latency and throughput. Use Caching (Redis/Memcached), CDNs for static assets, and efficient database queries. Profile the system to find and eliminate bottlenecks.",
      infographic: (
        <div className="flex items-center justify-center gap-2 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[8px]">USER</div>
          <ArrowRight className="w-3 h-3 text-zinc-700" />
          <div className="px-2 py-1 bg-zinc-100 text-zinc-900 rounded text-[8px] font-bold">CACHE</div>
          <ArrowRight className="w-3 h-3 text-zinc-700" />
          <div className="w-8 h-8 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[8px]">DB</div>
          <div className="absolute top-2 right-2 flex items-center gap-1">
            <Zap className="w-3 h-3 text-yellow-500" />
            <span className="text-[8px] text-yellow-500 font-bold">FAST PATH</span>
          </div>
        </div>
      ),
      terms: [
        { term: "Latency", definition: "The time it takes for data to travel from source to destination." },
        { term: "Throughput", definition: "The number of requests a system can handle in a given time." },
        { term: "CDN", definition: "Content Delivery Network. A geographically distributed group of servers for fast content delivery." }
      ]
    },
    { 
      title: "Security", 
      icon: <Lock className="w-5 h-5" />,
      details: "Protect data and users. Implement AuthN/AuthZ (OAuth2/OIDC), Encryption at rest and in transit (TLS), Rate Limiting, and DDoS protection. Follow the principle of 'Least Privilege'.",
      infographic: (
        <div className="flex items-center justify-center p-4 bg-white/5 rounded-xl border border-white/10 relative h-32">
          <div className="w-24 h-24 rounded-full border border-zinc-700 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border border-zinc-500 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center">
                <Lock className="w-4 h-4 text-zinc-900" />
              </div>
            </div>
          </div>
          <div className="absolute top-2 left-2 text-[8px] text-zinc-500">CONFIDENTIALITY</div>
          <div className="absolute top-2 right-2 text-[8px] text-zinc-500">INTEGRITY</div>
          <div className="absolute bottom-2 text-[8px] text-zinc-500">AVAILABILITY</div>
        </div>
      ),
      terms: [
        { term: "AuthN vs AuthZ", definition: "Authentication (who you are) vs Authorization (what you can do)." },
        { term: "TLS/SSL", definition: "Protocols for providing secure communication over a computer network." },
        { term: "Rate Limiting", definition: "A strategy for limiting network traffic to prevent resource exhaustion." }
      ]
    },
    { 
      title: "Maintainability", 
      icon: <RefreshCw className="w-5 h-5" />,
      details: "Write clean, modular code. Use CI/CD for automated deployments. Implement robust logging, monitoring, and alerting (Observability). Ensure the system is easy to evolve over time.",
      infographic: (
        <div className="flex items-center justify-center gap-2 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-[8px]">CODE</div>
          <div className="w-4 h-px bg-zinc-700"></div>
          <div className="px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-[8px]">TEST</div>
          <div className="w-4 h-px bg-zinc-700"></div>
          <div className="px-2 py-1 bg-zinc-100 text-zinc-900 rounded text-[8px] font-bold">DEPLOY</div>
          <div className="absolute bottom-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-zinc-500 rounded-full"></div>
            <span className="text-[8px] text-zinc-500 uppercase tracking-widest">Continuous Loop</span>
          </div>
        </div>
      ),
      terms: [
        { term: "Technical Debt", definition: "The implied cost of additional rework caused by choosing an easy solution now instead of a better approach." },
        { term: "Observability", definition: "The ability to measure the internal state of a system from its external outputs." },
        { term: "Refactoring", definition: "Restructuring existing computer code without changing its external behavior." }
      ]
    },
    { 
      title: "Testing", 
      icon: <ListChecks className="w-5 h-5" />,
      details: "Implement a robust testing strategy: Unit, Integration, and E2E tests. Use Load Testing to verify performance under stress and Regression Testing to ensure new changes don't break existing features.",
      infographic: (
        <div className="flex flex-col items-center justify-end p-4 bg-white/5 rounded-xl border border-white/10 h-32">
          <div className="w-8 h-4 bg-zinc-100 rounded-t-sm mb-1"></div>
          <div className="w-16 h-6 bg-zinc-700 rounded-sm mb-1"></div>
          <div className="w-24 h-10 bg-zinc-800 rounded-b-sm"></div>
          <div className="w-full flex justify-between mt-2 text-[8px] text-zinc-500 px-2">
            <span>UNIT</span>
            <span>INTEGRATION</span>
            <span>E2E</span>
          </div>
        </div>
      ),
      terms: [
        { term: "Regression Test", definition: "Testing to ensure that a recent code change has not adversely affected existing features." },
        { term: "Load Testing", definition: "Testing the system's behavior under a specific expected load." },
        { term: "Unit Test", definition: "Testing the smallest functional unit of code in isolation." }
      ]
    },
    { 
      title: "User Experience", 
      icon: <Monitor className="w-5 h-5" />,
      details: "Design for the end-user. Minimize perceived latency with optimistic UI updates. Provide clear feedback for long-running operations and ensure accessibility (a11y) across all devices.",
      infographic: (
        <div className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="w-24 h-16 bg-zinc-800 border border-zinc-700 rounded-lg p-2 flex flex-col gap-2">
            <div className="h-2 w-full bg-zinc-700 rounded-full"></div>
            <div className="h-2 w-2/3 bg-zinc-700 rounded-full"></div>
            <div className="mt-auto h-4 w-12 bg-zinc-100 rounded-sm"></div>
          </div>
          <span className="text-[8px] text-zinc-500 uppercase tracking-widest">Responsive Design</span>
        </div>
      ),
      terms: [
        { term: "Optimistic UI", definition: "Updating the UI immediately before the server responds to make the app feel faster." },
        { term: "Accessibility (a11y)", definition: "Designing software so that it can be used by people with disabilities." },
        { term: "Perceived Latency", definition: "How fast a user thinks a system is, regardless of actual technical latency." }
      ]
    },
    { 
      title: "Cost Estimation", 
      icon: <TrendingUp className="w-5 h-5" />,
      details: "Estimate infrastructure costs (EC2, S3, RDS). Consider the cost of third-party APIs and data transfer fees. Optimize resource usage to balance performance and budget.",
      infographic: (
        <div className="flex items-end justify-center gap-2 p-4 bg-white/5 rounded-xl border border-white/10 h-32">
          <div className="w-6 h-12 bg-zinc-800 rounded-t"></div>
          <div className="w-6 h-20 bg-zinc-700 rounded-t"></div>
          <div className="w-6 h-8 bg-zinc-600 rounded-t"></div>
          <div className="w-6 h-16 bg-zinc-100 rounded-t"></div>
          <div className="absolute top-2 left-2 text-[8px] text-zinc-500 uppercase">Resource Allocation</div>
        </div>
      ),
      terms: [
        { term: "TCO", definition: "Total Cost of Ownership. The purchase price plus the costs of operation." },
        { term: "OpEx", definition: "Operating Expense. Ongoing costs for running a product or system." },
        { term: "CapEx", definition: "Capital Expenditure. Funds used to acquire or upgrade physical assets." }
      ]
    },
    { 
      title: "Documentation", 
      icon: <Terminal className="w-5 h-5" />,
      details: "Maintain up-to-date documentation. Use Swagger/OpenAPI for APIs, Architecture Decision Records (ADRs) for key choices, and Runbooks for incident response.",
      infographic: (
        <div className="grid grid-cols-2 gap-2 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="p-2 bg-zinc-800 border border-zinc-700 rounded flex flex-col gap-1">
            <div className="h-1 w-full bg-zinc-600 rounded"></div>
            <div className="h-1 w-full bg-zinc-600 rounded"></div>
            <span className="text-[6px] text-zinc-500">ADR</span>
          </div>
          <div className="p-2 bg-zinc-800 border border-zinc-700 rounded flex flex-col gap-1">
            <div className="h-1 w-full bg-zinc-600 rounded"></div>
            <div className="h-1 w-full bg-zinc-600 rounded"></div>
            <span className="text-[6px] text-zinc-500">RUNBOOK</span>
          </div>
          <div className="p-2 bg-zinc-800 border border-zinc-700 rounded flex flex-col gap-1">
            <div className="h-1 w-full bg-zinc-600 rounded"></div>
            <div className="h-1 w-full bg-zinc-600 rounded"></div>
            <span className="text-[6px] text-zinc-500">API DOCS</span>
          </div>
          <div className="p-2 bg-zinc-100 rounded flex flex-col gap-1">
            <div className="h-1 w-full bg-zinc-400 rounded"></div>
            <div className="h-1 w-full bg-zinc-400 rounded"></div>
            <span className="text-[6px] text-zinc-900 font-bold uppercase">Wiki</span>
          </div>
        </div>
      ),
      terms: [
        { term: "ADR", definition: "Architecture Decision Record. A document that captures an important architectural decision." },
        { term: "Swagger", definition: "A suite of tools for designing, building, and documenting RESTful APIs." },
        { term: "Runbook", definition: "A compilation of procedures and operations that the system administrator or operator carries out." }
      ]
    },
    { 
      title: "Migration Plan", 
      icon: <ArrowRightLeft className="w-5 h-5" />,
      details: "Plan for seamless transitions. Use Blue-Green or Canary deployments to minimize risk. Have a clear rollback strategy and plan for data migrations with zero downtime.",
      infographic: (
        <div className="flex items-center justify-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="w-12 h-12 rounded-full bg-blue-900/20 border border-blue-500 flex items-center justify-center">
            <span className="text-[8px] text-blue-500 font-bold">BLUE</span>
          </div>
          <ArrowRightLeft className="w-4 h-4 text-zinc-700" />
          <div className="w-12 h-12 rounded-full bg-green-900/20 border border-green-500 flex items-center justify-center">
            <span className="text-[8px] text-green-500 font-bold">GREEN</span>
          </div>
          <div className="absolute bottom-2 text-[8px] text-zinc-500 uppercase tracking-widest">Zero Downtime</div>
        </div>
      ),
      terms: [
        { term: "Blue-Green", definition: "A deployment technique that reduces downtime and risk by running two identical production environments." },
        { term: "Canary Release", definition: "A technique to reduce the risk of introducing a new software version by slowly rolling out the change to a small subset of users." },
        { term: "Rollback", definition: "The process of returning the system to a previous stable state after a failed deployment." }
      ]
    }
  ];

  return (
    <div className="space-y-12">
      <h2 className="text-5xl font-sans font-bold tracking-tight">System Design Interview Prep</h2>
      
      <TheorySection title="15 Core Concepts for System Design">
        <p className="mb-8 text-zinc-500">Click on a concept to view its detailed "slide" with infographics and term definitions.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {concepts.map((concept, i) => (
            <button 
              key={i} 
              onClick={() => setSelectedConcept(i)}
              className={`p-4 rounded-xl border transition-all text-left flex flex-col gap-3 group ${
                selectedConcept === i 
                  ? 'bg-zinc-900 border-zinc-900 text-white shadow-lg' 
                  : 'bg-white border-zinc-200 hover:border-zinc-400 text-zinc-900'
              }`}
            >
              <div className={`${selectedConcept === i ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-900'}`}>
                {concept.icon}
              </div>
              <p className="text-xs font-bold leading-tight">{concept.title}</p>
            </button>
          ))}
        </div>

        {selectedConcept !== null && (
          <div className="mt-8 p-8 bg-zinc-900 text-white rounded-3xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="flex-1 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    {concepts[selectedConcept].icon}
                  </div>
                  <h3 className="text-3xl font-bold">{concepts[selectedConcept].title}</h3>
                </div>
                
                <p className="text-lg leading-relaxed text-zinc-300">
                  {concepts[selectedConcept].details}
                </p>

                <div className="space-y-4 pt-4 border-t border-white/10">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">Key Terms</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {concepts[selectedConcept].terms.map((t, i) => (
                      <div key={i} className="space-y-1">
                        <p className="text-xs font-bold text-white">{t.term}</p>
                        <p className="text-[10px] text-zinc-400 leading-relaxed">{t.definition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:w-80 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">Visual Concept</h4>
                {concepts[selectedConcept].infographic}
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-[10px] text-zinc-500 italic leading-relaxed">
                    This infographic visualizes the core flow or structure of {concepts[selectedConcept].title} within a distributed system.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex justify-between items-center pt-8 border-t border-white/10">
              <button 
                onClick={() => setSelectedConcept(null)}
                className="text-xs font-mono uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
              >
                Close Slide
              </button>
              <div className="flex gap-2">
                <button 
                  disabled={selectedConcept === 0}
                  onClick={() => setSelectedConcept(selectedConcept - 1)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 disabled:opacity-20 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  disabled={selectedConcept === concepts.length - 1}
                  onClick={() => setSelectedConcept(selectedConcept + 1)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 disabled:opacity-20 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </TheorySection>

      <TheorySection title="The Framework for Solving Ambiguous Problems">
        <p>
          System design is not about finding the "right" answer, but about demonstrating your ability to navigate trade-offs and build scalable, reliable systems.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
          <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
            <p className="font-bold text-sm mb-1">1. Clarify</p>
            <p className="text-[10px] text-zinc-500">Ask about scale, users, and core features. Define the scope.</p>
          </div>
          <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
            <p className="font-bold text-sm mb-1">2. Back-of-Envelope</p>
            <p className="text-[10px] text-zinc-500">Estimate QPS, storage, and bandwidth needs.</p>
          </div>
          <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
            <p className="font-bold text-sm mb-1">3. High-Level Design</p>
            <p className="text-[10px] text-zinc-500">Draw the main components and their interactions.</p>
          </div>
          <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
            <p className="font-bold text-sm mb-1">4. Deep Dive</p>
            <p className="text-[10px] text-zinc-500">Focus on bottlenecks, data consistency, and scaling.</p>
          </div>
        </div>
      </TheorySection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <InfoCard title="Common Components">
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Load Balancers:</strong> Distribute traffic.</li>
            <li>• <strong>API Gateway:</strong> Entry point, auth, rate limiting.</li>
            <li>• <strong>Cache:</strong> Redis/Memcached for speed.</li>
            <li>• <strong>Message Queues:</strong> Async processing.</li>
            <li>• <strong>Databases:</strong> SQL vs. NoSQL based on needs.</li>
          </ul>
        </InfoCard>
        
        <InfoCard title="Scaling Strategies">
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Vertical Scaling:</strong> Bigger machines.</li>
            <li>• <strong>Horizontal Scaling:</strong> More machines.</li>
            <li>• <strong>Sharding:</strong> Partitioning data.</li>
            <li>• <strong>Replication:</strong> Master-Slave for reads.</li>
          </ul>
        </InfoCard>
      </div>
    </div>
  );
};

const SystemDesignBlueprintsChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">System Design Blueprints</h2>
    
    <TheorySection title="Push Notification System">
      <p className="mb-6">A typical push notification system covers major channels: In-App, Email, SMS/OTP, and Social Media.</p>
      <div className="p-8 bg-zinc-50 rounded-3xl border border-zinc-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="font-bold text-sm">1. Notification Gateway</p>
            <p className="text-xs text-zinc-500">Receives single or batch notifications from business services (Order, Payment, etc.).</p>
            
            <p className="font-bold text-sm">2. Distribution Service</p>
            <p className="text-xs text-zinc-500">Validates, formats, and schedules messages based on user settings and templates.</p>
          </div>
          <div className="space-y-4">
            <p className="font-bold text-sm">3. Notification Router (Queues)</p>
            <p className="text-xs text-zinc-500">Messages are sent to routers (queues) to be picked up by specific channel services.</p>
            
            <p className="font-bold text-sm">4. Channel Services</p>
            <p className="text-xs text-zinc-500">Communicate with internal/external delivery channels (FCM, APNs, SendGrid, etc.).</p>
          </div>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="ChatGPT-like System">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h4 className="font-bold">1. Training Phase</h4>
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Pre-training:</strong> Decoder-only transformer trained on massive internet data to predict future words.</li>
            <li>• <strong>Fine-tuning:</strong> 3-step process (SFT, Reward Model, PPO) to turn it into a question-answering model.</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold">2. Inference (Answering)</h4>
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Content Moderation:</strong> Filters inappropriate questions/responses.</li>
            <li>• <strong>Response Generation:</strong> The model generates text based on the prompt.</li>
            <li>• <strong>Template Fallback:</strong> Used if moderation fails.</li>
          </ul>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="YouTube-like Video Streaming">
      <div className="p-8 bg-zinc-900 text-white rounded-3xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4 border border-zinc-700 rounded-xl">
            <p className="font-bold text-sm mb-2">Upload & Storage</p>
            <p className="text-[10px] text-zinc-400">Raw files to S3, metadata to DB/Cache.</p>
          </div>
          <div className="p-4 border border-zinc-700 rounded-xl">
            <p className="font-bold text-sm mb-2">Transcoding</p>
            <p className="text-[10px] text-zinc-400">Convert to multiple bitrates/formats (HLS/DASH).</p>
          </div>
          <div className="p-4 border border-zinc-700 rounded-xl">
            <p className="font-bold text-sm mb-2">Distribution</p>
            <p className="text-[10px] text-zinc-400">CDN edge nodes cache content for low latency.</p>
          </div>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Scan to Pay (Digital Wallet)">
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 text-xs font-bold">1</div>
          <div>
            <p className="font-bold text-sm">Merchant Generation</p>
            <p className="text-xs text-zinc-500 leading-relaxed">Cashier tallies goods {"->"} sends order to PSP {"->"} PSP generates QR code URL {"->"} Merchant displays QR.</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 text-xs font-bold">2</div>
          <div>
            <p className="font-bold text-sm">Consumer Payment</p>
            <p className="text-xs text-zinc-500 leading-relaxed">Consumer scans QR {"->"} confirms amount {"->"} clicks "Pay" {"->"} Wallet app notifies PSP {"->"} PSP marks paid and notifies both.</p>
          </div>
        </div>
      </div>
    </TheorySection>
  </div>
);

const LeadershipChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Engineering Leadership</h2>
    
    <TheorySection title="The 5 Levels of Leadership (John Maxwell)">
      <div className="space-y-4 mt-8">
        {[
          { l: "5. Pinnacle", d: "People follow because of who you are and what you represent." },
          { l: "4. People Development", d: "People follow because of what you have done for them." },
          { l: "3. Production", d: "People follow because of what you have done for the organization." },
          { l: "2. Permission", d: "People follow because they want to." },
          { l: "1. Position", d: "People follow because they have to." }
        ].map((level, i) => (
          <div key={i} className="p-3 bg-white border border-zinc-200 rounded-lg flex items-center gap-4">
            <span className="font-mono text-zinc-300 text-xl">0{5-i}</span>
            <div>
              <p className="font-bold text-xs">{level.l}</p>
              <p className="text-[10px] text-zinc-500">{level.d}</p>
            </div>
          </div>
        ))}
      </div>
    </TheorySection>

    <TheorySection title="Managing Strategic Technical Debt">
      <p>
        Not all debt is bad. Sometimes you deliberately take on debt to hit a market window. The key is <strong>visibility</strong> and <strong>intent</strong>.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <InfoCard title="The Debt Quadrant">
          <ul className="text-[10px] space-y-2 text-zinc-500">
            <li>• <strong>Reckless/Inadvertent:</strong> "What's layering?"</li>
            <li>• <strong>Reckless/Deliberate:</strong> "We don't have time for design."</li>
            <li>• <strong>Prudent/Inadvertent:</strong> "Now we know how we should have done it."</li>
            <li>• <strong>Prudent/Deliberate:</strong> "We must ship now and deal with consequences later."</li>
          </ul>
        </InfoCard>
        <InfoCard title="Repayment Strategy">
          <p className="text-xs text-zinc-600">Allocate 20% of every sprint to "Maintenance" or "Refactoring". If debt grows too high, interest (bugs/slowness) will consume all your capacity.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="The Transition to Leadership">
      <p>
        Leadership is not about being the best coder; it's about making everyone around you better. It's moving from "I" to "We".
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="Mentorship vs. Sponsorship">
          <p className="text-xs text-zinc-600">
            <strong>Mentorship:</strong> Giving advice and sharing knowledge. <strong>Sponsorship:</strong> Using your influence to create opportunities for others.
          </p>
        </InfoCard>
        <InfoCard title="Strategic Thinking">
          <p className="text-xs text-zinc-600">
            Looking beyond the next sprint. Understanding business goals and aligning technical decisions with them.
          </p>
        </InfoCard>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Building High-Performing Teams">
        <ul className="text-xs space-y-2 text-zinc-500">
          <li>• <strong>Psychological Safety:</strong> Creating an environment where it's safe to fail.</li>
          <li>• <strong>Autonomy:</strong> Giving teams the freedom to choose their tools and methods.</li>
          <li>• <strong>Mastery:</strong> Providing opportunities for continuous learning.</li>
          <li>• <strong>Purpose:</strong> Connecting daily work to the company's mission.</li>
        </ul>
      </InfoCard>
      
      <InfoCard title="Conflict Resolution">
        <p className="text-sm text-zinc-700">
          Conflicts are inevitable. The goal is not to avoid them, but to resolve them constructively. Focus on the problem, not the person. Use data to drive decisions.
        </p>
      </InfoCard>
    </div>
  </div>
);

const FutureTechChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">The Future of Software</h2>
    
    <TheorySection title="AI-Assisted Engineering">
      <p>
        AI is not replacing engineers; it's augmenting them. From Copilots to automated refactoring, the way we write code is fundamentally changing.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <InfoCard title="LLMs in the SDLC">
          <ul className="text-[10px] space-y-2 text-zinc-500">
            <li>• <strong>Code Generation:</strong> Rapid prototyping and boilerplate.</li>
            <li>• <strong>Bug Detection:</strong> AI-powered static analysis.</li>
            <li>• <strong>Documentation:</strong> Auto-generating clear, concise docs.</li>
          </ul>
        </InfoCard>
        <InfoCard title="The New Role of the Engineer">
          <p className="text-xs text-zinc-600">The focus shifts from <strong>writing</strong> code to <strong>reviewing</strong> and <strong>architecting</strong> systems. Prompt engineering becomes a core skill.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="The Future of Human-Computer Interaction (HCI)">
      <p>
        Beyond screens and keyboards. Voice, gesture, and direct neural interfaces are on the horizon.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <InfoCard title="Spatial Computing">
          <p className="text-xs text-zinc-600">AR/VR/MR. Blending the digital and physical worlds. Requires new UI/UX paradigms and high-performance, low-latency backends.</p>
        </InfoCard>
        <InfoCard title="Brain-Computer Interfaces (BCI)">
          <p className="text-xs text-zinc-600">Direct communication between the brain and external devices. Still in early stages, but with massive potential for accessibility and productivity.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Beyond the Current Horizon">
      <p>
        Technology never stops evolving. To stay relevant, we must look at the emerging trends that will shape the next decade of engineering.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Quantum Computing</p>
          <p className="text-[10px] text-zinc-500">Solving problems that are impossible for classical computers. Impact on cryptography and optimization.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Edge Computing</p>
          <p className="text-[10px] text-zinc-500">Moving computation closer to the user to reduce latency and bandwidth. Essential for IoT and AR/VR.</p>
        </div>
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl">
          <p className="font-bold text-sm mb-1">Web3 & Decentralization</p>
          <p className="text-[10px] text-zinc-500">Building applications on decentralized protocols. Ownership, privacy, and censorship resistance.</p>
        </div>
      </div>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Sustainable Engineering">
        <p className="text-sm text-zinc-700">
          The environmental impact of software is becoming a critical concern. Optimizing code for energy efficiency and choosing green cloud providers.
        </p>
      </InfoCard>
      <InfoCard title="Ethical AI">
        <p className="text-sm text-zinc-700">
          Ensuring AI systems are fair, transparent, and accountable. Dealing with bias in data and the societal impact of automation.
        </p>
      </InfoCard>
    </div>
  </div>
);

const CaseStudiesChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Real-World Case Studies</h2>
    
    <TheorySection title="WhatsApp: 50 Engineers for 1 Billion Users">
      <p>
        WhatsApp's success was built on <strong>Erlang</strong> and a philosophy of extreme efficiency. They focused on vertical scaling before horizontal.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <InfoCard title="The Tech Stack">
          <ul className="text-[10px] space-y-2 text-zinc-500">
            <li>• <strong>Erlang/BEAM:</strong> Perfect for massive concurrency.</li>
            <li>• <strong>FreeBSD:</strong> Highly optimized network stack.</li>
            <li>• <strong>Mnesia:</strong> Distributed database for session data.</li>
          </ul>
        </InfoCard>
        <InfoCard title="Key Lesson">
          <p className="text-xs text-zinc-600">Don't over-engineer. Focus on a language that handles your core problem (concurrency) natively. WhatsApp achieved 2 million concurrent connections per server.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Uber: From Monolith to 4,000 Microservices">
      <p>
        Uber's rapid growth forced a move from a Python monolith to a massive microservices architecture.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <InfoCard title="The Challenges">
          <p className="text-xs text-zinc-600">Managing 4,000+ services led to "Microservices Sprawl". They had to build custom tools like <strong>Cadence</strong> (workflow orchestration) and <strong>M3</strong> (metrics platform).</p>
        </InfoCard>
        <InfoCard title="The Pivot: Macroservices">
          <p className="text-xs text-zinc-600">Uber eventually consolidated some services into "Macroservices" to reduce complexity and improve developer productivity. Finding the right service boundary is an art.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Stack Overflow: The Monolithic Powerhouse">
      <p>Contrary to popular belief, Stack Overflow serves massive traffic with only 9 on-premise web servers using a monolithic architecture.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <InfoCard title="The Reality">
          <ul className="text-xs space-y-2 text-zinc-500">
            <li>• <strong>Monolithic:</strong> Single application codebase.</li>
            <li>• <strong>On-Premise:</strong> Own servers, not cloud-based.</li>
            <li>• <strong>Efficiency:</strong> High performance through simplicity.</li>
          </ul>
        </InfoCard>
        <InfoCard title="The Interview Expectation">
          <p className="text-xs text-zinc-500 italic">Interviewer usually expects: Microservices, Event Sourcing, CQRS, and heavy sharding.</p>
        </InfoCard>
      </div>
    </TheorySection>

    <TheorySection title="Netflix: Evolution of API Architecture">
      <div className="space-y-6">
        <p className="text-sm">Netflix moved through 4 major stages to handle its scale:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { t: "Monolith", d: "Single Java WAR file. Simple but hard to scale teams." },
            { t: "Direct Access", d: "Client talks to 1000s of microservices. Performance nightmare." },
            { t: "Gateway Aggregation", d: "Zuul handles orchestration. Single entry point." },
            { t: "GraphQL Federation", d: "DGS (Domain Graph Service) allows specific field requests." }
          ].map((s, i) => (
            <div key={i} className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl">
              <p className="font-bold text-xs mb-1">{s.t}</p>
              <p className="text-[10px] text-zinc-500">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Discord: Trillions of Messages">
      <p className="mb-6">Discord's journey from MongoDB to Cassandra to ScyllaDB.</p>
      <div className="p-6 bg-zinc-900 text-white rounded-2xl">
        <div className="flex items-center justify-between text-center">
          <div>
            <p className="text-xs font-bold">MongoDB</p>
            <p className="text-[10px] text-zinc-400">100M messages</p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-600" />
          <div>
            <p className="text-xs font-bold">Cassandra</p>
            <p className="text-[10px] text-zinc-400">Billions (LSM Tree issues)</p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-600" />
          <div>
            <p className="text-xs font-bold">ScyllaDB</p>
            <p className="text-[10px] text-zinc-400">Trillions (C++ performance)</p>
          </div>
        </div>
      </div>
    </TheorySection>

    <TheorySection title="Figma: 100X Postgres Scaling">
      <ul className="text-sm space-y-4">
        <li>1. <strong>Vertical Scaling:</strong> Upgraded to largest AWS instances (r5.24xlarge).</li>
        <li>2. <strong>Vertical Partitioning:</strong> Migrated high-traffic tables (Figma Files) to separate DBs.</li>
        <li>3. <strong>Horizontal Partitioning:</strong> Sharding across multiple physical databases using a custom DBProxy.</li>
      </ul>
    </TheorySection>
  </div>
);

const ConclusionChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Conclusion: The Journey Begins</h2>
    
    <TheorySection title="The Ever-Evolving Architect">
      <p>
        Software architecture is not a destination; it's a continuous journey of learning, adapting, and making informed trade-offs. As you move forward in your career, remember that the best architectures are those that are simple, maintainable, and solve the right problems for the right people.
      </p>
    </TheorySection>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InfoCard title="Stay Curious">
        <p className="text-sm text-zinc-700">
          Never stop asking "why". Explore new technologies, but always evaluate them critically. Read books, attend conferences, and engage with the community.
        </p>
      </InfoCard>
      <InfoCard title="Build and Learn">
        <p className="text-sm text-zinc-700">
          Theory is important, but practice is where true understanding happens. Build projects, make mistakes, and learn from them. The most valuable lessons are often learned in the trenches.
        </p>
      </InfoCard>
    </div>

    <div className="p-12 bg-zinc-900 text-white rounded-3xl text-center">
      <h3 className="text-3xl font-serif italic mb-4">"The only way to go fast is to go well."</h3>
      <p className="text-zinc-400">— Robert C. Martin (Uncle Bob)</p>
    </div>
  </div>
);

const GlossaryChapter = () => (
  <div className="space-y-12">
    <h2 className="text-5xl font-sans font-bold tracking-tight">Glossary of Terms</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
      <div className="space-y-2">
        <p className="font-bold text-sm">API</p>
        <p className="text-xs text-zinc-500">Application Programming Interface. A set of rules for how software components interact.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Backend</p>
        <p className="text-xs text-zinc-500">The server-side of an application, handling data and business logic.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Frontend</p>
        <p className="text-xs text-zinc-500">The client-side of an application, what the user sees and interacts with.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Full-Stack</p>
        <p className="text-xs text-zinc-500">Development involving both frontend and backend systems.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Latency</p>
        <p className="text-xs text-zinc-500">The time it takes for a request to travel from client to server and back.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Throughput</p>
        <p className="text-xs text-zinc-500">The amount of data or number of requests a system can handle in a given time.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Scalability</p>
        <p className="text-xs text-zinc-500">The ability of a system to handle increasing amounts of work by adding resources.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Redundancy</p>
        <p className="text-xs text-zinc-500">The duplication of critical components to increase system reliability.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">CI/CD</p>
        <p className="text-xs text-zinc-500">Continuous Integration and Continuous Deployment. Automating the software release process.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Docker</p>
        <p className="text-xs text-zinc-500">A platform for developing, shipping, and running applications in containers.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Kubernetes (K8s)</p>
        <p className="text-xs text-zinc-500">An open-source system for automating deployment, scaling, and management of containerized applications.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Microservices</p>
        <p className="text-xs text-zinc-500">An architectural style that structures an application as a collection of services.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Monolith</p>
        <p className="text-xs text-zinc-500">A traditional unified model for software program design.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Serverless</p>
        <p className="text-xs text-zinc-500">A cloud computing execution model where the cloud provider runs the server, and dynamically manages the allocation of machine resources.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">SQL</p>
        <p className="text-xs text-zinc-500">Structured Query Language. Used for managing data in relational databases.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">NoSQL</p>
        <p className="text-xs text-zinc-500">Non-relational databases designed for distributed data stores with large data storage needs.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Cache Eviction</p>
        <p className="text-xs text-zinc-500">The process of removing items from a cache to make room for new data (e.g., LRU, LFU).</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">GitOps</p>
        <p className="text-xs text-zinc-500">An operational framework that takes DevOps best practices used for application development and applies them to infrastructure automation.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">CIA Triad</p>
        <p className="text-xs text-zinc-500">Confidentiality, Integrity, and Availability. The three core principles of cybersecurity.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">XSS</p>
        <p className="text-xs text-zinc-500">Cross-Site Scripting. A type of security vulnerability where an attacker injects malicious scripts into a web application.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">SOLID</p>
        <p className="text-xs text-zinc-500">Five design principles intended to make software designs more understandable, flexible, and maintainable.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">gRPC</p>
        <p className="text-xs text-zinc-500">A high-performance, open-source universal RPC framework developed by Google.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Webhooks</p>
        <p className="text-xs text-zinc-500">Automated messages sent from apps when something happens.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Rate Limiting</p>
        <p className="text-xs text-zinc-500">A strategy for limiting network traffic to prevent service exhaustion and DoS attacks.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Zero Trust</p>
        <p className="text-xs text-zinc-500">A security model that requires strict identity verification for every person and device trying to access resources on a private network.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Eventual Consistency</p>
        <p className="text-xs text-zinc-500">A consistency model used in distributed computing that informally guarantees that, if no new updates are made to a given data item, eventually all accesses to that item will return the last updated value.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Strong Consistency</p>
        <p className="text-xs text-zinc-500">A consistency model where any read operation returns the most recent write for a given data item.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">CSRF</p>
        <p className="text-xs text-zinc-500">Cross-Site Request Forgery. An attack that forces an authenticated user to execute unwanted actions on a web application.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">SSRF</p>
        <p className="text-xs text-zinc-500">Server-Side Request Forgery. A vulnerability where a server is tricked into making requests to internal or external resources.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">IaC</p>
        <p className="text-xs text-zinc-500">Infrastructure as Code. Managing and provisioning infrastructure through machine-readable definition files.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Observability</p>
        <p className="text-xs text-zinc-500">The ability to measure the internal state of a system by examining its outputs (Metrics, Logs, Traces).</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">TDD</p>
        <p className="text-xs text-zinc-500">Test-Driven Development. A software development process relying on short, repeated development cycles.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">BDD</p>
        <p className="text-xs text-zinc-500">Behavior-Driven Development. A process that encourages collaboration between developers, QA, and non-technical stakeholders.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Singleton</p>
        <p className="text-xs text-zinc-500">A design pattern that restricts the instantiation of a class to one single instance.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Factory Method</p>
        <p className="text-xs text-zinc-500">A creational pattern that uses factory methods to deal with the problem of creating objects without having to specify the exact class of the object that will be created.</p>
      </div>
      <div className="space-y-2">
        <p className="font-bold text-sm">Dependency Injection</p>
        <p className="text-xs text-zinc-500">A design pattern in which an object receives other objects that it depends on.</p>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isPreparingPrint, setIsPreparingPrint] = useState(false);

  const isInIframe = useMemo(() => {
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  }, []);

  const handlePrint = () => {
    setIsPreparingPrint(true);
    // Small delay to allow UI to update (spinner etc)
    setTimeout(() => {
      try {
        window.print();
      } catch (error) {
        console.error("Print failed:", error);
      } finally {
        setIsPreparingPrint(false);
      }
    }, 500);
  };

  const chapters: Chapter[] = [
    { id: 'intro', title: 'Manifesto', icon: <BookOpen className="w-4 h-4" />, content: <IntroChapter /> },
    { id: 'basics', title: 'Architecture Basics', icon: <Compass className="w-4 h-4" />, content: <ArchitectureBasicsChapter /> },
    { id: 'requirements', title: 'Requirements', icon: <ClipboardList className="w-4 h-4" />, content: <RequirementsChapter /> },
    { id: 'client-server', title: 'Client-Server', icon: <Monitor className="w-4 h-4" />, content: <ClientServerChapter /> },
    { id: 'context', title: 'Strategy & Risk', icon: <Layers className="w-4 h-4" />, content: <GreenfieldBrownfieldChapter /> },
    { id: 'data', title: 'Data Systems', icon: <Database className="w-4 h-4" />, content: <DataStrategyChapter /> },
    { id: 'nosql', title: 'Advanced Data', icon: <Infinity className="w-4 h-4" />, content: <AdvancedDataSystemsChapter /> },
    { id: 'performance', title: 'Runtime & Memory', icon: <Zap className="w-4 h-4" />, content: <PerformanceChapter /> },
    { id: 'jobs', title: 'Background Jobs', icon: <RefreshCw className="w-4 h-4" />, content: <BackgroundJobsChapter /> },
    { id: 'scalability', title: 'Scalability', icon: <Scale className="w-4 h-4" />, content: <ScalabilityChapter /> },
    { id: 'caching', title: 'Caching', icon: <HardDrive className="w-4 h-4" />, content: <CachingChapter /> },
    { id: 'infra', title: 'Infrastructure', icon: <Server className="w-4 h-4" />, content: <InfrastructureChapter /> },
    { id: 'cloud', title: 'Cloud Computing', icon: <Cloud className="w-4 h-4" />, content: <CloudComputingChapter /> },
    { id: 'api', title: 'API & Real-time', icon: <Network className="w-4 h-4" />, content: <CommunicationChapter /> },
    { id: 'time', title: 'Time & i18n', icon: <Clock className="w-4 h-4" />, content: <TimeAndI18nChapter /> },
    { id: 'testing', title: 'Testing & QA', icon: <Activity className="w-4 h-4" />, content: <TestingChapter /> },
    { id: 'monitoring', title: 'Monitoring', icon: <EyeIcon className="w-4 h-4" />, content: <MonitoringChapter /> },
    { id: 'security', title: 'Security & SOLID', icon: <ShieldCheck className="w-4 h-4" />, content: <SecurityChapter /> },
    { id: 'patterns', title: 'Design Patterns', icon: <Square className="w-4 h-4" />, content: <DesignPatternsChapter /> },
    { id: 'distributed', title: 'Distributed Systems', icon: <Share2 className="w-4 h-4" />, content: <DistributedSystemsChapter /> },
    { id: 'arch', title: 'Architecture Patterns', icon: <Layout className="w-4 h-4" />, content: <ArchitecturePatternsChapter /> },
    { id: 'frontend', title: 'Frontend Deep Dive', icon: <Monitor className="w-4 h-4" />, content: <FrontendDeepDiveChapter /> },
    { id: 'devops', title: 'DevOps & CI/CD', icon: <Terminal className="w-4 h-4" />, content: <DevOpsChapter /> },
    { id: 'soft-skills', title: 'Soft Skills', icon: <Users className="w-4 h-4" />, content: <SoftSkillsChapter /> },
    { id: 'career', title: 'Career Growth', icon: <TrendingUp className="w-4 h-4" />, content: <CareerGrowthChapter /> },
    { id: 'web-apis', title: 'Modern Web APIs', icon: <Globe className="w-4 h-4" />, content: <ModernWebAPIsChapter /> },
    { id: 'data-2', title: 'Advanced DB (Part 2)', icon: <Database className="w-4 h-4" />, content: <DatabaseDeepDive2Chapter /> },
    { id: 'microservices', title: 'Microservices', icon: <Layers className="w-4 h-4" />, content: <MicroservicesChapter /> },
    { id: 'auth-2', title: 'Auth Deep Dive', icon: <Lock className="w-4 h-4" />, content: <AuthDeepDiveChapter /> },
    { id: 'ai', title: 'AI in Engineering', icon: <Bot className="w-4 h-4" />, content: <AiEngineeringChapter /> },
    { id: 'a11y', title: 'Accessibility', icon: <Accessibility className="w-4 h-4" />, content: <AccessibilityChapter /> },
    { id: 'system-design', title: 'System Design', icon: <Layout className="w-4 h-4" />, content: <SystemDesignChapter /> },
    { id: 'blueprints', title: 'Blueprints', icon: <Box className="w-4 h-4" />, content: <SystemDesignBlueprintsChapter /> },
    { id: 'leadership', title: 'Leadership', icon: <Users className="w-4 h-4" />, content: <LeadershipChapter /> },
    { id: 'future', title: 'Future Tech', icon: <Globe className="w-4 h-4" />, content: <FutureTechChapter /> },
    { id: 'cases', title: 'Case Studies', icon: <BookOpen className="w-4 h-4" />, content: <CaseStudiesChapter /> },
    { id: 'conclusion', title: 'Conclusion', icon: <CheckCircle className="w-4 h-4" />, content: <ConclusionChapter /> },
    { id: 'glossary', title: 'Glossary', icon: <ListChecks className="w-4 h-4" />, content: <GlossaryChapter /> },
  ];

  const nextChapter = () => setActiveChapter((prev) => (prev + 1) % chapters.length);
  const prevChapter = () => setActiveChapter((prev) => (prev - 1 + chapters.length) % chapters.length);

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed top-0 left-0 h-full bg-white border-r border-zinc-200 z-50 transition-all duration-300 ease-in-out",
          isSidebarOpen ? "w-72" : "w-0 overflow-hidden"
        )}
      >
        <div className="p-8 h-full flex flex-col">
          <div className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
              <Code2 className="text-white w-5 h-5" />
            </div>
            <span className="font-bold tracking-tight text-lg">EngTheory v2.0</span>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-200 scrollbar-track-transparent">
            {chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                onClick={() => setActiveChapter(index)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left",
                  activeChapter === index 
                    ? "bg-zinc-900 text-white" 
                    : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                )}
              >
                {chapter.icon}
                <span className="truncate">{chapter.title}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-8 border-t border-zinc-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/seed/mitxel/100/100" alt="Author" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="text-xs font-bold">Mitxel Moriana</p>
                <p className="text-[10px] text-zinc-400">Engineering Manager</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main 
        className={cn(
          "transition-all duration-300 ease-in-out min-h-screen flex flex-col",
          isSidebarOpen ? "ml-72" : "ml-0"
        )}
      >
        {/* Header */}
        <header className="sticky top-0 bg-[#F5F5F0]/80 backdrop-blur-md z-40 border-b border-zinc-200/50 px-8 py-4 flex items-center justify-between">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-zinc-200 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end gap-1 print:hidden">
              <button 
                onClick={handlePrint}
                disabled={isPreparingPrint}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 bg-zinc-900 text-white rounded-lg text-xs font-medium transition-colors",
                  isPreparingPrint ? "opacity-50 cursor-not-allowed" : "hover:bg-zinc-800"
                )}
              >
                {isPreparingPrint ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Printer className="w-4 h-4" />
                )}
                <span>{isPreparingPrint ? "Preparing..." : "Export PDF"}</span>
              </button>
              {isInIframe && (
                <p className="text-[9px] text-zinc-400 max-w-[120px] text-right leading-tight">
                  If dialog doesn't open, try in a new tab.
                </p>
              )}
            </div>

            <span className="text-xs font-mono text-zinc-400 print:hidden">CHAPTER {activeChapter + 1} / {chapters.length}</span>
            <div className="flex items-center gap-1 print:hidden">
              <button 
                onClick={prevChapter}
                className="p-2 hover:bg-zinc-200 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextChapter}
                className="p-2 hover:bg-zinc-200 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 max-w-5xl mx-auto w-full px-8 py-16 print:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {chapters[activeChapter].content}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Print View (Hidden by default, shown only during print) */}
        <div className="hidden print:block max-w-5xl mx-auto w-full px-8 py-16 space-y-24">
          <div className="text-center mb-24">
            <h1 className="text-6xl font-bold mb-4">Software Architecture Beginner Course</h1>
            <p className="text-xl text-zinc-500 italic">Comprehensive Engineering Strategy Guide v2.0</p>
            <div className="mt-8 text-sm text-zinc-400">Author: Mitxel Moriana</div>
          </div>
          {chapters.map((chapter, index) => (
            <div key={chapter.id} className="page-break-after-always">
              <div className="mb-8 pb-4 border-b-2 border-zinc-900">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Chapter {index + 1}</span>
                <h2 className="text-4xl font-bold mt-2">{chapter.title}</h2>
              </div>
              {chapter.content}
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="px-8 py-12 border-t border-zinc-200/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-400">© 2026 Gen AI Workshop Theory. Comprehensive Strategy Guide.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors">Documentation</a>
            <a href="#" className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors">Resources</a>
            <a href="#" className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors">Contact</a>
          </div>
        </footer>
      </main>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-zinc-200 z-50 progress-bar">
        <motion.div 
          className="h-full bg-zinc-900"
          initial={{ width: 0 }}
          animate={{ width: `${((activeChapter + 1) / chapters.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}
