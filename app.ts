/**
 * Enterprise Large-Scale CRM Platform App Gateway Entrypoint
 */

import { startCrmPlatform } from './index';

export default function main() {
  startCrmPlatform();
}

if (require.main === module) {
  main();
}
