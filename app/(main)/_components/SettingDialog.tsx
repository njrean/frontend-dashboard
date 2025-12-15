import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Settings, BotMessageSquareIcon, FolderDotIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
   Card,
   CardContent,
   CardHeader,
   CardDescription,
   CardTitle,
   CardFooter
} from '@/components/ui/card'
import {
   Tabs,
   TabsContent,
   TabsList,
   TabsTrigger
} from '@/components/ui/tabs'
import {
   Dialog,
   DialogClose,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from "@/components/ui/dialog"
import {
   Form,
   FormControl,
   FormDescription,
   FormField,
   FormItem,
   FormLabel,
   FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

const ProjectFormSchema = z.object({
   projectName: z.string().min(1, 'Project name is required')
})

interface ProjectSettingProps {
   initialProjectName: string;
   onSave: () => void;
}
const ProjectSetting = ({ initialProjectName, onSave }: ProjectSettingProps) => {
   const projectForm = useForm<z.infer<typeof ProjectFormSchema>>({
      resolver: zodResolver(ProjectFormSchema),
      defaultValues: { projectName: initialProjectName }
   })
   return (
      <div className='flex flex-col w-full'>

         <Form {...projectForm}>
            <form onSubmit={projectForm.handleSubmit(onSave)} className='flex items-end gap-1'>
               <FormField
                  control={projectForm.control}
                  name='projectName'
                  render={({ field }) => (
                     <FormItem className='w-full'>
                        <FormLabel className='text-sm font-medium'>Project Name</FormLabel>
                        <FormDescription>The project name must be unique from other projects</FormDescription>
                        <FormControl>
                           <Input
                              className='h-8 rounded-sm'
                              placeholder='Your project name' {...field} />
                        </FormControl>
                        <FormMessage />
                     </FormItem>
                  )}
               />
               <Button type='submit' variant="default" className='h-8 rounded-sm' disabled>Save</Button>
            </form>
         </Form>

         <Separator className='mt-5 mb-4' />

         <p className='text-sm font-medium text-red-500 mb-3'>
            Danger Zone
         </p>

         <Card className='w-full flex-row items-center shadow-none rounded-sm border-red-200 dark:border-red-400'>
            <CardHeader className='flex-1'>
               <CardTitle className='text-sm font-normal'>Delete this project</CardTitle>
               <CardDescription className='text-xs'>Once you delete a project, there is no going back. Please be certain.</CardDescription>
            </CardHeader>
            <CardContent>
               <Button variant="outline"
                  className='text-red-500 shadow-none hover:bg-destructive hover:text-secondary dark:hover:bg-destructive dark:hover:text-primary'>
                  Delete this project
               </Button>
            </CardContent>
         </Card>

      </div>
   );
}

const AgentSetting = () => {
   return (
      <div>
         Agent
      </div>
   )
}

const tabs = [
   {
      name: 'Agents',
      value: 'agents',
      icon: BotMessageSquareIcon,
   },
   {
      name: 'Project',
      value: 'project',
      icon: FolderDotIcon,
   }
]

interface SettingDialogProps {
   open: boolean;
}
function SettingDialog({ open }: SettingDialogProps) {

   const initialProjectName = "JavaScript"

   return (

      <Dialog>

         <DialogTrigger asChild>
            <div>{open ? (
               <Button
                  variant="ghost"
                  className="flex items-center justify-start">
                  <Settings />
                  Settings
               </Button>

            ) : (
               <Button
                  variant="ghost">
                  <Settings />
               </Button>
            )}</div>
         </DialogTrigger>

         <DialogContent
            className="p-0 h-[600px] min-w-[770px] max-w-[1000px]">

            <Tabs defaultValue='agents' className='flex-row'>

               <div className="flex flex-col flex-1 bg-muted dark:bg-black rounded-l-lg pt-2 px-1.5 gap-4">

                  <DialogTitle className="text-sm text-start text-muted-foreground font-medium pl-2">
                     Settings
                  </DialogTitle>

                  <TabsList className='h-fit w-full flex-col p-0 gap-2 bg-transparent'>
                     {tabs.map(tab => (
                        <TabsTrigger
                           key={tab.value}
                           value={tab.value}
                           className='
                           rounded-sm py-1.5 px-1.5 w-full flex flex-row items-center justify-start gap-2
                           text-muted-foreground font-normal
                           data-[state=active]:bg-primary/10
                           data-[state=active]:text-primary 
                           data-[state=active]:shadow-none 
                           dark:data-[state=active]:bg-primary/15
                           dark:data-[state=active]:border-transparent'
                        >
                           <tab.icon />
                           {tab.name}
                        </TabsTrigger>
                     ))}
                  </TabsList>

               </div>

               {tabs.map(tab => (
                  <TabsContent key={tab.value} value={tab.value} className="flex-3">

                     {/* <p className='text-muted-foreground text-sm'>{tab.content}</p> */}

                     <div className="flex flex-col justify-start items-start px-4 py-4 gap-4">
                        <div className="text-lg font-medium">
                           {tab.name}
                        </div>
                        <Separator />
                        {tab.value === 'agents' ? (
                           <AgentSetting />
                        ) : (
                           <ProjectSetting
                              initialProjectName={initialProjectName}
                              onSave={() => { }}
                           />
                        )}
                     </div>

                  </TabsContent>
               ))}
            </Tabs>


         </DialogContent>
      </Dialog>


   )
}

export default SettingDialog