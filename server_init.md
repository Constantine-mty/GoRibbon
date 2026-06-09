
# 启动
```
cd /media/desk16/MaTianyu/Components/GoRibbon
nohup python3 -m http.server 5173 --bind 0.0.0.0 > go-ribbon.log 2>&1 &
```

# 访问
> http://服务器IP:5173/index.html
> http://147.236.141.195:5173/index.html

# 查看启动
```
ps aux | grep "python3 -m http.server 5173"
lsof -i :5173
curl http://localhost:5173/index.html
```

# 查看日志
`tail -f go-ribbon.log`

# 关闭进程
```
lsof -ti :5173
# 输出一个PID
kill -9 PID
```


