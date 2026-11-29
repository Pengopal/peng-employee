/**
 * Command-line arguments for the scripts' CLIs. `vp run <task> -- --flag` passes the `--` separator through,
 * and `parseArgs` would reject it as a positional argument, so a leading `--` is dropped.
 */
export function cliArgs(argv: readonly string[] = process.argv): string[] {
  const args = argv.slice(2);
  return args[0] === '--' ? args.slice(1) : args;
}
