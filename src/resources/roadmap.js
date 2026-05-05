const roadmap = [
  {
    product: "Kernel",
    brand: "orange",
    columns: [
      {
        title: "Planned",
        tasks: [
          {
            title: "Fix fork() child detection",
            description:
              "Replace the hardcoded pid == 101 check in init.c with the correct pid == 0 check to match standard Unix fork semantics.",
            type: "bug",
          },
          {
            title: "Implement sys_wait properly",
            description:
              "Block the calling process until a child transitions to TASK_ZOMBIE, collect exit status, and reap the descriptor. Requires parent/child tracking in the scheduler.",
            type: "feature",
          },
          {
            title: "Implement real sys_sleep",
            description:
              "Replace the yield loop with a proper sleep mechanism — remove the task from the ready queue and re-insert it after N timer ticks.",
            type: "improvement",
          },
          {
            title: "Zombie task reaping",
            description:
              "Free TASK_ZOMBIE descriptors and stacks after the parent collects the exit status via wait(). Prevents memory leak on repeated process creation.",
            type: "bug",
          },
          {
            title: "pmm_free() implementation",
            description:
              "Implement actual frame reclamation in the PMM using a bitmap or free-frame stack. Currently pmm_free() is a no-op.",
            type: "improvement",
          },
        ],
      },
      {
        title: "In Progress",
        tasks: [
          {
            title: "General bug fixing",
            description:
              "Ongoing stabilization across the memory subsystem, scheduler edge cases, and paging boundary conditions.",
            type: "bug",
          },
          {
            title: "Documentation",
            description:
              "Writing and updating educational documentation for all kernel subsystems in docsmdx/.",
            type: "documentation",
          },
        ],
      },
      {
        title: "Completed",
        tasks: [
          {
            title: "PMM with pre-reservation pool",
            description:
              "Physical Memory Manager with 64-frame pool carved from highest usable region before heap initialization.",
            type: "feature",
          },
          {
            title: "First-fit slab heap (kmalloc)",
            description:
              "Kernel heap allocator with first-fit strategy, block splitting, and one-pass coalescing on free.",
            type: "feature",
          },
          {
            title: "Paging initialization order fix",
            description:
              "paging_init() now runs before memory_init(). Introduced placement_end to correctly mark the kernel boundary.",
            type: "bug",
          },
          {
            title: "PAGE_USER PDE propagation fix",
            description:
              "map_page() now upgrades Page Directory entry flags to match Page Table entry flags, fixing user-mode page faults.",
            type: "bug",
          },
          {
            title: "Round-robin preemptive scheduler",
            description:
              "Timer-driven scheduler with circular ready queue, time slices, and TSS stack updates for ring transitions.",
            type: "feature",
          },
          {
            title: "ELF loader",
            description:
              "Parses ELF32 binaries from MUPIXFS and maps program segments into memory for execve.",
            type: "feature",
          },
          {
            title: "MUPIXFS v1 (MFF1)",
            description:
              "Flat read-only filesystem format with 12-byte header, file entry table, and host-side mkmupixfs build tool.",
            type: "feature",
          },
          {
            title: "Syscall ABI (int 0x80)",
            description:
              "Register-based syscall interface with 11 implemented syscalls and user-space libc wrappers.",
            type: "feature",
          },
        ],
      },
    ],
  },
  {
    product: "User Space",
    brand: "cyan",
    columns: [
      {
        title: "Planned",
        tasks: [
          {
            title: "Run arbitrary programs from shell",
            description:
              "Allow the shell to execve() programs by name rather than only matching hardcoded command strings.",
            type: "feature",
          },
          {
            title: "Shell argument parsing",
            description:
              "Parse command-line arguments and pass a real argv[] array to execve'd programs.",
            type: "feature",
          },
          {
            title: "init respawn loop",
            description:
              "Re-enable the while(1) respawn loop in definit so the shell restarts automatically after exit.",
            type: "bug",
          },
          {
            title: "sys_read multi-byte support",
            description:
              "Allow sys_read to read more than one byte per call into the provided buffer.",
            type: "improvement",
          },
        ],
      },
      {
        title: "In Progress",
        tasks: [
          {
            title: "Shell stability",
            description:
              "Fixing edge cases in input handling, echo, and command parsing.",
            type: "bug",
          },
        ],
      },
      {
        title: "Completed",
        tasks: [
          {
            title: "definit — first user process",
            description:
              "First Ring 3 process. Forks and execs the shell on startup.",
            type: "feature",
          },
          {
            title: "Interactive shell",
            description:
              "User-space shell with help, version, clear, reboot, and exit commands.",
            type: "feature",
          },
          {
            title: "Minimal libc",
            description:
              "printf, gets, fork, execve, exit, wait, strlen, strcmp, memset — all backed by MUPIX syscalls.",
            type: "feature",
          },
          {
            title: "crt0 startup",
            description:
              "Assembly C runtime startup that calls main() and invokes exit() on return.",
            type: "feature",
          },
        ],
      },
    ],
  },
];

const task = {
  bug: {
    label: "Bug",
    color: "red",
  },
  feature: {
    label: "Feature",
    color: "green",
  },
  improvement: {
    label: "Improvement",
    color: "orange",
  },
  documentation: {
    label: "Docs",
    color: "cyan",
  },
  performance: {
    label: "Performance",
    color: "yellow",
  },
  security: {
    label: "Security",
    color: "indigo",
  },
};

export { roadmap, task };
