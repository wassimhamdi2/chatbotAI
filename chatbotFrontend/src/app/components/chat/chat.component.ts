import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatService } from '../../services/chat.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html'
})
export class ChatComponent {
  messages: { sender: string; text: string }[] = [];
  userMessage = '';

  constructor(private chatService: ChatService) { }

  
  stripMarkdown(text: string): string {
    return text
      .replace(/\*\*(.*?)\*\*/g, '$1')      
      .replace(/__(.*?)__/g, '$1')        
      .replace(/#+\s*(.*)/g, '$1')         
      .replace(/```[\s\S]*?```/g, '')      
      .replace(/`([^`]+)`/g, '$1')          
      .replace(/>\s*(.*)/g, '$1')           

  }

  send() {
    if (!this.userMessage.trim()) return;

    const msg = this.userMessage;
    this.messages.push({ sender: 'You', text: msg });
    this.userMessage = '';

    this.chatService.sendMessage(msg).subscribe((res: any) => {
      const rawReply = res.choices[0].message.content;
      const cleanReply = this.stripMarkdown(rawReply);

      this.messages.push({ sender: 'AI', text: cleanReply });

      setTimeout(() => {
        const chatWindow = document.getElementById('chat-window');
        if (chatWindow) chatWindow.scrollTop = chatWindow.scrollHeight;
      }, 50);
    });
  }
}
