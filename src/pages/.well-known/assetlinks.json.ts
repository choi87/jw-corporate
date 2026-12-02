import type { APIRoute } from 'astro';

const currentDistributionSigner = '27408a59bd12a8b2c98025b6490d4aaf474e8da4ed4697737ad734249d5f892e';

export const GET: APIRoute = () => {
  const fingerprints = (import.meta.env.TALKMATE_APK_SIGNER_SHA256 || currentDistributionSigner).split(',')
    .map((value: string) => value.trim().replaceAll(':', '').toUpperCase())
    .filter((value: string) => /^[0-9A-F]{64}$/.test(value))
    .map((value: string) => value.match(/../g)!.join(':'));
  return new Response(JSON.stringify(fingerprints.length ? [{
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: 'com.example.kakaotalkautobot',
      sha256_cert_fingerprints: fingerprints,
    },
  }] : []), {headers: {'Content-Type': 'application/json'}});
};
