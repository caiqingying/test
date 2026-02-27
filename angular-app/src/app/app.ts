import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MyGreeter } from './my-greeter';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  greetingMessage:string = ''

  constructor(private myGreeter:MyGreeter){}

  ngOnInit(){
    // 获取当前时间返回的字符 （默认使用当前时间）
    this.greetingMessage = this.myGreeter.greeting(10);

    // // 获取指定时间返回的字符
    // this.greetingMessage = this.myGreeter.greeting(18);

    // // 获取指定时间返回的字符
    // this.greetingMessage = this.myGreeter.greeting(6);

  }
}
