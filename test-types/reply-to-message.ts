import type { TeleMessage } from '../lib/@types/telegram-types'

declare const message: TeleMessage

if (message.reply_to_message) {
  const repliedMessageId: number = message.reply_to_message.message_id
  void repliedMessageId

  // @ts-expect-error The Bot API omits the reply field on the replied-to message.
  message.reply_to_message.reply_to_message
}
