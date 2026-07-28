import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { initialAIInsights } from '../services/projectService';
import { Sparkles, ArrowRight } from 'lucide-react';

export const AIInsights: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent dark:from-amber-950/40 dark:via-slate-900 dark:to-slate-900 p-6 rounded-xl border border-slate-200 dark:border-amber-900/30 text-slate-900 dark:text-white shadow-sm dark:shadow-md">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand/10 dark:bg-brand/20 text-brand dark:text-orange-400 text-xs font-bold border border-brand/20 dark:border-brand/40">
            <Sparkles className="w-3.5 h-3.5" /> Construction Predictive Engine
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Enterprise Risk & Efficiency Intelligence</h1>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl">
            Automated site log synthesis, weather shear analysis, material price arbitrage, and schedule risk mitigation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {initialAIInsights.map((insight) => (
          <Card key={insight.id} hoverable className="flex flex-col justify-between border-slate-200 dark:border-slate-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant={insight.impact === 'High' ? 'danger' : 'warning'}>
                  {insight.impact} Impact Risk
                </Badge>
                <span className="text-[10px] text-slate-400">{insight.createdAt}</span>
              </div>
              <CardTitle className="mt-2 text-base text-slate-900 dark:text-white">
                {insight.title}
              </CardTitle>
              <CardDescription className="text-brand font-medium">
                {insight.projectName}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {insight.description}
              </p>

              <div className="p-3 rounded-md bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-brand" /> Recommended Action
                </span>
                <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                  {insight.recommendedAction}
                </p>
              </div>
            </CardContent>

            <div className="p-5 pt-0">
              <Button variant="outline" size="sm" className="w-full justify-between" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Execute Mitigations
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
