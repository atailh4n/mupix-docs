const changelog = [
  {
    date: "2026-05-04",
    title: "v0.4 — Memory & Paging Stabilization",
    description:
      "Complete rewrite of the kernel memory subsystem. PMM, heap, and paging now initialize in the correct order with proper Multiboot reservation.",
    sections: [
      {
        title: "New Subsystems",
        bullets: [
          "Physical Memory Manager (PMM) with 64-frame pre-reservation pool",
          "Slab heap allocator (kmalloc) with first-fit strategy and coalescing free",
          "Virtual Memory Manager (vm.c) with page fault dispatch",
          "Round-robin preemptive scheduler driven by PIT at 100 Hz",
        ],
      },
      {
        title: "Critical Bug Fixes",
        bullets: [
          "Fixed memory corruption caused by incorrect initialization order — paging_init now runs before memory_init",
          "Introduced kernel_end_final (placement_end) to correctly mark the end of kernel + page tables before heap init",
          "Fixed PAGE_USER not being propagated to Page Directory entries in map_page(), causing user-mode page faults",
          "Extended identity mapping to cover full physical RAM reported by Multiboot MMAP (was previously capped at 4–16 MB)",
          "Replaced imprecise 64 KB MBI exclusion hack with precise per-structure reservations",
        ],
      },
      {
        title: "MUPIXFS",
        bullets: [
          "Standardized header to 12 bytes with 4-byte magic field (MFF1)",
          "Fixed header entry offset to use sizeof(struct mupixfs_header) instead of hardcoded constant",
          "Synced kernel driver and host mkmupixfs tool to the new format",
        ],
      },
      {
        title: "Diagnostics",
        bullets: [
          "Page fault handler now logs faulting address (CR2), EIP, and error code to serial before panicking",
          "Panic handler writes to serial so output survives VGA corruption",
          "PMM prints diagnostic output during frame allocation",
        ],
      },
    ],
  },
  {
    date: "2026-04-10",
    title: "Process Management & ELF Loading",
    description:
      "MUPIX gains real user processes. ELF loading, fork, execve, and a preemptive scheduler make the system feel like a real OS for the first time.",
    sections: [
      {
        title: "New Features",
        bullets: [
          "ELF loader — parses and loads user-space ELF binaries from MUPIXFS",
          "fork() syscall — creates a child process by copying the parent's register frame",
          "execve() syscall — replaces current process image with a new ELF binary",
          "exit() syscall — terminates the current process and triggers reschedule",
          "definit — first user-mode process, forks and execs the shell",
          "Separated user and kernel build steps in the Makefile",
        ],
      },
      {
        title: "Syscall Improvements",
        bullets: [
          "Fixed fragile syscall ABI — return value now written through the regs struct on stack",
          "Added security checks in the ELF loader (boundary validation)",
          "Improved PIT initialization with explicit mode and channel configuration",
        ],
      },
    ],
  },
  {
    date: "2026-03-20",
    title: "LDT, TTY, and Task Crash Fixes",
    sections: [
      {
        title: "New Features",
        bullets: [
          "Local Descriptor Table (LDT) support added to GDT",
          "Basic TTY driver wrapping VGA output and keyboard input",
        ],
      },
      {
        title: "Bug Fixes",
        bullets: [
          "Fixed critical boot crash — Memory Manager was initialized before Paging, causing heap corruption",
          "Moved task_init() to kmain with a one-time execution guard to prevent double initialization",
          "Fixed memory alignment — enforced 4-byte alignment for MemoryBlock and all heap allocations",
          "Expanded identity mapping from 4 MB to 16 MB to safely cover heap range",
          "Fixed exception vectors — vectors.asm now correctly handles exceptions with and without error codes, preventing triple faults",
        ],
      },
    ],
  },
  {
    date: "2026-03-01",
    title: "Syscalls, Context Switching, and Ring 3",
    description:
      "MUPIX gains user-mode support. Processes can now cross the privilege boundary via int 0x80.",
    sections: [
      {
        title: "New Features",
        bullets: [
          "GDT with kernel (Ring 0) and user (Ring 3) segments",
          "Task State Segment (TSS) for ring transitions",
          "int 0x80 syscall mechanism with register-based ABI (eax=number, ebx/ecx/edx=args)",
          "Cooperative multitasking with basic task switcher",
          "syscall and task shell commands for demonstration",
        ],
      },
    ],
  },
  {
    date: "2026-02-15",
    title: "Paging and Heap Allocator",
    sections: [
      {
        title: "New Features",
        bullets: [
          "i386 identity paging (4 MB) — first working virtual memory setup",
          "First-fit heap allocator with coalescing in kernel/mm/",
          "malloc and free exposed in libc",
          "Interactive test command in shell to demonstrate allocation",
        ],
      },
    ],
  },
  {
    date: "2026-02-01",
    title: "Multi-Architecture Reorganization",
    description:
      "MUPIX moves from a monolithic src/ layout to a proper multi-architecture structure.",
    sections: [
      {
        title: "Structural Changes",
        bullets: [
          "i386-specific code moved to arch/i386/",
          "Architecture-independent kernel core created in kernel/",
          "Minimal libc/ created for shared utilities",
          "User-side shell moved to user/shell/",
          "Multi-arch build system using top-level Makefile and arch/*/make.config",
          "build_i386.sh and clean_all.sh added as compatibility wrappers",
        ],
      },
      {
        title: "Documentation",
        bullets: [
          "Comprehensive educational documentation added under docsmdx/",
          "All Turkish comments translated to English",
        ],
      },
    ],
  },
];

export { changelog };
