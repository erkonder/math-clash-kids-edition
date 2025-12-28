import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useGameStore } from '@/store/game-store';
import { NeoButton } from '@/components/ui/neo-button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { ShieldCheck, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
const authSchema = z.object({
  name: z.string().min(2, 'Name too short'),
  password: z.string()
    .min(8, 'At least 8 characters')
    .regex(/[A-Z]/, 'Must contain uppercase')
    .regex(/[a-z]/, 'Must contain lowercase')
    .regex(/[0-9]/, 'Must contain a number')
    .regex(/[^A-Za-z0-9]/, 'Must contain special character'),
});
type AuthForm = z.infer<typeof authSchema>;
export function AuthPage() {
  const navigate = useNavigate();
  const setUser = useGameStore((s) => s.setUser);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, watch } = useForm<AuthForm>({
    resolver: zodResolver(authSchema),
    defaultValues: { name: '', password: '' }
  });
  const password = watch('password', '');
  const strengthRules = [
    { label: '8+ chars', met: password.length >= 8 },
    { label: 'Upper', met: /[A-Z]/.test(password) },
    { label: 'Lower', met: /[a-z]/.test(password) },
    { label: 'Number', met: /[0-9]/.test(password) },
    { label: 'Special', met: /[^A-Za-z0-9]/.test(password) },
  ];
  const onSubmit = async (data: AuthForm) => {
    setLoading(true);
    try {
      // Simulation of auth
      const response = await fetch('/api/users', {
        method: 'POST',
        body: JSON.stringify({ name: data.name }),
      });
      const result = await response.json();
      if (result.success) {
        setUser({ id: result.data.id, name: result.data.name });
        toast.success(`Welcome, ${data.name}!`);
        navigate('/difficulty');
      }
    } catch (e) {
      toast.error('Auth failed');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="max-w-md mx-auto px-4 py-12 min-h-screen flex items-center">
      <div className="w-full bg-white border-4 border-black p-8 rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex justify-center mb-8">
          <div className="p-4 bg-purple-400 border-4 border-black rounded-full">
            <UserIcon className="w-8 h-8" />
          </div>
        </div>
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-gray-100 border-2 border-black p-1 h-auto">
            <TabsTrigger value="login" className="py-2 data-[state=active]:bg-black data-[state=active]:text-white rounded-lg font-bold">LOGIN</TabsTrigger>
            <TabsTrigger value="register" className="py-2 data-[state=active]:bg-black data-[state=active]:text-white rounded-lg font-bold">JOIN</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label className="font-bold uppercase text-xs">Hero Name</Label>
                <Input {...register('name')} className="border-2 border-black rounded-xl h-12" placeholder="e.g. MathMaster" />
                {errors.name && <p className="text-red-500 text-xs font-bold">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label className="font-bold uppercase text-xs">Secret Code</Label>
                <Input type="password" {...register('password')} className="border-2 border-black rounded-xl h-12" placeholder="••••••••" />
                {errors.password && <p className="text-red-500 text-xs font-bold">{errors.password.message}</p>}
              </div>
              <NeoButton type="submit" disabled={loading} className="w-full h-14 text-xl font-black bg-yellow-400 mt-4">
                LET'S PLAY!
              </NeoButton>
            </form>
          </TabsContent>
          <TabsContent value="register">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
               <div className="space-y-2">
                <Label className="font-bold uppercase text-xs">Pick a Name</Label>
                <Input {...register('name')} className="border-2 border-black rounded-xl h-12" />
                {errors.name && <p className="text-red-500 text-xs font-bold">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label className="font-bold uppercase text-xs">Secret Code</Label>
                <Input type="password" {...register('password')} className="border-2 border-black rounded-xl h-12" />
                <div className="grid grid-cols-3 gap-1 mt-2">
                  {strengthRules.map((rule) => (
                    <div key={rule.label} className={cn("flex items-center gap-1 text-[10px] font-bold p-1 border border-black rounded", rule.met ? "bg-green-200" : "bg-red-100")}>
                      <ShieldCheck className={cn("w-3 h-3", rule.met ? "text-green-600" : "text-red-400")} />
                      {rule.label}
                    </div>
                  ))}
                </div>
              </div>
              <NeoButton type="submit" disabled={loading} className="w-full h-14 text-xl font-black bg-green-400 mt-4">
                START ADVENTURE
              </NeoButton>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}