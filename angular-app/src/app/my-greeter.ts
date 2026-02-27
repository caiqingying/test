import { Injectable } from '@angular/core';

// 自定义问候服务
// 可实例化，根据当前时间返回不同的问候字符

@Injectable({
  // 根级注入，整个应用共享一个实例
  providedIn: 'root',
})

export class MyGreeter {
  constructor(){}

  greeting(customHour?:number):string {
    // 获取当前时间的小时
    //优化1、优先使用注入的测试时间，如果没有使用当前时间
    const currentHour = customHour !== undefined ? customHour : new Date().getHours();

    // 按时间段判断返回对应的字符问候
    // 六点AM-12AM点之间是上午好
    if(currentHour>=6 && currentHour<12){
      return 'Good morning';
    }

    // 12点AM-18点PM之间是下午好
    if(currentHour>=12 && currentHour<18){
      return 'Good afternoon';
    }

    // 6PM-次日6AM
    // // 这里还可以进行优化，将时间段细分，
    // 同时做一些大于24 数据的处理 以防注入的地方出现数据异常，导致程序崩溃
    // 同时做一些小于0 数据的处理
    else{
      return 'Good evening';
    }

  }
}
