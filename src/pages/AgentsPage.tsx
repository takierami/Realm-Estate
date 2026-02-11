import { agents } from '@/lib/data/mockData';
import { AgentCard } from '@/components/composite/AgentCard';
import { motion } from 'motion/react';

export function AgentsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-accent uppercase tracking-[0.2em] text-sm font-medium mb-4"
          >
            Meet Our Team
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-fluid-3xl font-serif mb-4"
          >
            Expert Real Estate Professionals
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-primary-foreground/80 max-w-3xl mx-auto"
          >
            Our award-winning agents bring decades of combined experience and an unwavering commitment to excellence in luxury real estate
          </motion.p>
        </div>
      </div>
      
      {/* Agents Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {agents.map((agent, index) => (
            <AgentCard key={agent.id} agent={agent} index={index} />
          ))}
        </div>
      </div>
      
      {/* Stats Section */}
      <div className="bg-secondary/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-accent mb-2">
                {agents.length}
              </div>
              <div className="text-muted-foreground">Expert Agents</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-4xl font-bold text-accent mb-2">
                {agents.reduce((sum, agent) => sum + agent.experience, 0)}+
              </div>
              <div className="text-muted-foreground">Years Combined Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-4xl font-bold text-accent mb-2">
                {agents.reduce((sum, agent) => sum + agent.sold, 0)}+
              </div>
              <div className="text-muted-foreground">Properties Sold</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-4xl font-bold text-accent mb-2">
                $2.5B+
              </div>
              <div className="text-muted-foreground">Total Sales Volume</div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
