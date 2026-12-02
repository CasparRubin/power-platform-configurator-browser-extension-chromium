import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "@helvety/shared/utils";

/**
 * Local Base UI tabs. `@helvety/ui` no longer exports `./tabs`, and its last
 * shared implementation used Tailwind 4 variants this extension does not compile.
 */
function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return <TabsPrimitive.Root className={cn("flex min-h-0 flex-col", className)} {...props} />;
}

function TabsList({ className, ...props }: TabsPrimitive.List.Props) {
  return <TabsPrimitive.List className={cn("flex w-full items-stretch", className)} {...props} />;
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return <TabsPrimitive.Tab className={cn("flex-1", className)} {...props} />;
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      keepMounted
      className={cn("outline-none [&[hidden]]:!hidden", className)}
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
