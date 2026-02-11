import { Star, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Agent } from '@/lib/data/mockData';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';

interface AgentCardProps {
  agent: Agent;
  index?: number;
}

export function AgentCard({ agent, index = 0 }: AgentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={agent.image}
          alt={agent.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-1">{agent.name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{agent.title}</p>
        
        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(agent.rating)
                    ? 'fill-accent text-accent'
                    : 'text-muted'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {agent.rating.toFixed(1)} ({agent.reviews} reviews)
          </span>
        </div>
        
        {/* Specialties */}
        <div className="flex flex-wrap gap-2 mb-4">
          {agent.specialty.map((spec, idx) => (
            <span
              key={idx}
              className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-md"
            >
              {spec}
            </span>
          ))}
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4 py-4 border-t border-b border-border">
          <div>
            <div className="text-2xl font-bold text-accent">{agent.sold}</div>
            <div className="text-xs text-muted-foreground">Properties Sold</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent">
              {formatCurrency(agent.volume)}
            </div>
            <div className="text-xs text-muted-foreground">Total Volume</div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="space-y-2">
          <a href={`tel:${agent.phone}`}>
            <Button variant="accent" size="md" className="w-full">
              <Phone className="w-4 h-4" />
              Call Agent
            </Button>
          </a>
          <a href={`mailto:${agent.email}`}>
            <Button variant="outline" size="md" className="w-full">
              <Mail className="w-4 h-4" />
              Email Agent
            </Button>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
