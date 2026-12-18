import { PROTOCOL_VERSION } from '@shadow-arena/shared';

export function getWebMetadata(): { readonly protocolVersion: number } {
  return { protocolVersion: PROTOCOL_VERSION };
}
