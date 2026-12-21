<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div class="absolute inset-0 grid-lines"></div>

    <div class="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary/20 blur-[110px] animate-drift"></div>
    <div class="absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[110px] animate-drift [animation-delay:-8s]"></div>
    <div class="absolute -bottom-48 left-1/3 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/10 blur-[110px]"></div>

    <span class="absolute -left-16 top-1/4 h-56 w-56 rounded-full bg-gradient-to-br from-primary to-accent opacity-[0.12]"></span>
    <span class="absolute right-[8%] top-[18%] h-44 w-44 rotate-[24deg] border-2 border-primary/30"></span>
    <span class="absolute bottom-[14%] left-[10%] h-24 w-24 -rotate-[18deg] border-2 border-accent/40"></span>
    <span class="absolute left-[7%] top-[58%] h-28 w-32 bg-accent/20 [clip-path:polygon(50%_0,100%_100%,0_100%)]"></span>
    <span class="absolute -bottom-24 right-[22%] h-72 w-72 rounded-full border-2 border-dashed border-primary/25"></span>
    <span class="absolute left-[28%] top-[30%] h-36 w-36 rounded-full border-2 border-dashed border-accent/25"></span>
  </div>
</template>
