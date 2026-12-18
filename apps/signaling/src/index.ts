import { PROTOCOL_VERSION } from '@shadow-arena/shared';

export function getSignalingMetadata(): { readonly protocolVersion: number } {
  return { protocolVersion: PROTOCOL_VERSION };
}
