import React, { useEffect, useRef, useState } from 'react';
import { X, Play, RotateCcw } from 'lucide-react';

const BugBlaster = ({ onClose }) => {
    const canvasRef = useRef(null);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [gameStarted, setGameStarted] = useState(false);

    useEffect(() => {
        if (!gameStarted) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const player = {
            x: canvas.width / 2,
            y: canvas.height - 100,
            width: 40,
            height: 40,
            color: '#00f2ff',
            speed: 5
        };

        const bullets = [];
        const enemies = [];
        const particles = [];
        let frame = 0;
        let animationId;
        let scoreCount = 0;

        const keys = {
            ArrowLeft: false,
            ArrowRight: false,
            ArrowUp: false,
            ArrowDown: false,
            Space: false
        };

        window.addEventListener('keydown', (e) => {
            if (e.code === 'Space') keys.Space = true;
            if (e.code === 'ArrowLeft') keys.ArrowLeft = true;
            if (e.code === 'ArrowRight') keys.ArrowRight = true;
            if (e.code === 'ArrowUp') keys.ArrowUp = true;
            if (e.code === 'ArrowDown') keys.ArrowDown = true;
        });

        window.addEventListener('keyup', (e) => {
            if (e.code === 'Space') keys.Space = false;
            if (e.code === 'ArrowLeft') keys.ArrowLeft = false;
            if (e.code === 'ArrowRight') keys.ArrowRight = false;
            if (e.code === 'ArrowUp') keys.ArrowUp = false;
            if (e.code === 'ArrowDown') keys.ArrowDown = false;
        });

        class Bullet {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.radius = 5;
                this.color = '#ff00ff';
                this.velocity = { x: 0, y: -10 };
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
            }

            update() {
                this.draw();
                this.x += this.velocity.x;
                this.y += this.velocity.y;
            }
        }

        class Enemy {
            constructor(x, y, radius, color, velocity) {
                this.x = x;
                this.y = y;
                this.radius = radius;
                this.color = color;
                this.velocity = velocity;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            update() {
                this.draw();
                this.x += this.velocity.x;
                this.y += this.velocity.y;
            }
        }

        class Particle {
            constructor(x, y, radius, color, velocity) {
                this.x = x;
                this.y = y;
                this.radius = radius;
                this.color = color;
                this.velocity = velocity;
                this.alpha = 1;
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.alpha;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
                ctx.restore();
            }

            update() {
                this.draw();
                this.velocity.x *= 0.99;
                this.velocity.y *= 0.99;
                this.x += this.velocity.x;
                this.y += this.velocity.y;
                this.alpha -= 0.01;
            }
        }

        const spawnEnemies = () => {
            if (frame % 60 === 0) {
                const radius = Math.random() * (30 - 10) + 10;
                const x = Math.random() * (canvas.width - radius);
                const y = 0 - radius;
                const color = `hsl(${Math.random() * 360}, 50%, 50%)`;
                const velocity = { x: 0, y: Math.random() * 3 + 1 };
                enemies.push(new Enemy(x, y, radius, color, velocity));
            }
        };

        const animate = () => {
            animationId = requestAnimationFrame(animate);
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Player Movement
            if (keys.ArrowLeft && player.x > 0) player.x -= player.speed;
            if (keys.ArrowRight && player.x < canvas.width - player.width) player.x += player.speed;
            if (keys.ArrowUp && player.y > 0) player.y -= player.speed;
            if (keys.ArrowDown && player.y < canvas.height - player.height) player.y += player.speed;

            // Draw Player
            ctx.fillStyle = player.color;
            ctx.shadowBlur = 20;
            ctx.shadowColor = player.color;
            ctx.beginPath();
            ctx.moveTo(player.x, player.y);
            ctx.lineTo(player.x - 20, player.y + 40);
            ctx.lineTo(player.x + 20, player.y + 40);
            ctx.closePath();
            ctx.fill();
            ctx.shadowBlur = 0;

            // Shooting
            if (keys.Space && frame % 10 === 0) {
                bullets.push(new Bullet(player.x, player.y));
            }

            particles.forEach((particle, index) => {
                if (particle.alpha <= 0) {
                    particles.splice(index, 1);
                } else {
                    particle.update();
                }
            });

            bullets.forEach((bullet, index) => {
                bullet.update();
                if (bullet.y + bullet.radius < 0) {
                    setTimeout(() => bullets.splice(index, 1), 0);
                }
            });

            enemies.forEach((enemy, index) => {
                enemy.update();

                // Collision with Player
                const dist = Math.hypot(player.x - enemy.x, player.y - enemy.y);
                if (dist - enemy.radius - 20 < 1) {
                    cancelAnimationFrame(animationId);
                    setGameOver(true);
                }

                // Collision with Bullets
                bullets.forEach((bullet, bulletIndex) => {
                    const dist = Math.hypot(bullet.x - enemy.x, bullet.y - enemy.y);
                    if (dist - enemy.radius - bullet.radius < 1) {
                        // Create explosions
                        for (let i = 0; i < enemy.radius * 2; i++) {
                            particles.push(new Particle(
                                bullet.x,
                                bullet.y,
                                Math.random() * 2,
                                enemy.color,
                                {
                                    x: (Math.random() - 0.5) * (Math.random() * 6),
                                    y: (Math.random() - 0.5) * (Math.random() * 6)
                                }
                            ));
                        }

                        setTimeout(() => {
                            enemies.splice(index, 1);
                            bullets.splice(bulletIndex, 1);
                            scoreCount += 100;
                            setScore(scoreCount);
                        }, 0);
                    }
                });

                if (enemy.y - enemy.radius > canvas.height) {
                    setTimeout(() => enemies.splice(index, 1), 0);
                }
            });

            spawnEnemies();
            frame++;
        };

        animate();

        return () => cancelAnimationFrame(animationId);
    }, [gameStarted]);

    return (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center">
            {!gameStarted && !gameOver && (
                <div className="text-center">
                    <h2 className="text-5xl font-mono font-bold text-primary mb-8 neon-text">BUG BLASTER</h2>
                    <p className="text-gray-300 mb-8 text-xl">Use Arrow Keys to Move, Space to Shoot</p>
                    <button
                        onClick={() => setGameStarted(true)}
                        className="px-8 py-4 bg-primary text-black font-bold text-xl rounded hover:bg-white transition-all neon-box"
                    >
                        START MISSION
                    </button>
                    <button
                        onClick={onClose}
                        className="block mt-4 text-gray-500 hover:text-white mx-auto"
                    >
                        Exit
                    </button>
                </div>
            )}

            {gameStarted && !gameOver && (
                <>
                    <canvas ref={canvasRef} className="absolute inset-0" />
                    <div className="absolute top-4 left-4 text-white font-mono text-2xl z-50">
                        Score: {score}
                    </div>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white hover:text-primary z-50"
                    >
                        <X size={32} />
                    </button>
                </>
            )}

            {gameOver && (
                <div className="text-center z-50">
                    <h2 className="text-6xl font-mono font-bold text-red-500 mb-4 neon-text">GAME OVER</h2>
                    <p className="text-3xl text-white mb-8">Final Score: {score}</p>
                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={() => {
                                setGameOver(false);
                                setScore(0);
                                setGameStarted(true);
                            }}
                            className="flex items-center px-6 py-3 bg-primary text-black font-bold rounded hover:bg-white transition-all"
                        >
                            <RotateCcw className="mr-2" /> Retry
                        </button>
                        <button
                            onClick={onClose}
                            className="flex items-center px-6 py-3 border border-gray-500 text-gray-300 font-bold rounded hover:border-white hover:text-white transition-all"
                        >
                            <X className="mr-2" /> Exit
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BugBlaster;
