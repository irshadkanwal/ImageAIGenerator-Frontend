export interface Artifact{
     artifacts: Array<{
          base64: string
          seed: number
          finishReason: string
        }>
}