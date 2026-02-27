import { TestBed } from '@angular/core/testing';

import { MyGreeter } from './my-greeter';

describe('MyGreeter', () => {
  let greeter: MyGreeter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    greeter = TestBed.inject(MyGreeter);
  });

  // 测试场景1 : 6AM -12AM 时段
  it('should return "Good morning" for 6AM - 12AM', () => {
    expect(greeter.greeting(6)).toBe('Good morning');
    expect(greeter.greeting(7)).toBe('Good morning');
    expect(greeter.greeting(8)).toBe('Good morning');
    expect(greeter.greeting(9)).toBe('Good morning');
    expect(greeter.greeting(11)).toBe('Good morning');
    expect(greeter.greeting(12)).not.toBe('Good morning'); // 临界值，不应该是上午好
  });

  // 测试场景2 : 12AM - 6PM 时段
  it('should return "Good afternoon" for 12AM - 6PM', () => {
    expect(greeter.greeting(12)).toBe('Good afternoon');
    expect(greeter.greeting(13)).toBe('Good afternoon');
    expect(greeter.greeting(14)).toBe('Good afternoon');
    expect(greeter.greeting(15)).toBe('Good afternoon');
    expect(greeter.greeting(17)).toBe('Good afternoon');
    expect(greeter.greeting(18)).not.toBe('Good afternoon'); // 临界值，不应该是下午好
  });

  // 测试场景3 : 6PM - 次日6AM 时段
  it('should return "Good evening" for 6PM - 次日6AM', () => {
    expect(greeter.greeting(18)).toBe('Good evening');
    expect(greeter.greeting(19)).toBe('Good evening');
    expect(greeter.greeting(20)).toBe('Good evening');
    expect(greeter.greeting(3)).toBe('Good evening');
    expect(greeter.greeting(6)).not.toBe('Good evening'); // 临界值，不应该是晚上好
  });

  // 测试场景4 : 测试当前时间返回的字符
  it('should work with current time', () => {
    const result = greeter.greeting();
    expect(['Good morning', 'Good afternoon', 'Good evening']).toContain(result);
    // 测试当前时间返回的字符
  });

  it('should be created', () => {
    expect(greeter).toBeTruthy();
  });
});
