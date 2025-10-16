import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

const contacts = [
	{
		id: 1,
		name: "Keshav",
		avatar:
			"https://api.dicebear.com/7.x/avataaars/svg?seed=Keshav&backgroundColor=b6e3f4",
	},
	{
		id: 2,
		name: "Jeehan",
		avatar:
			"https://api.dicebear.com/7.x/avataaars/svg?seed=Jeehan&backgroundColor=c0aede",
	},
	{
		id: 3,
		name: "Aditya",
		avatar:
			"https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya&backgroundColor=ffd5dc",
	},
	{
		id: 4,
		name: "Debarpon",
		avatar:
			"https://api.dicebear.com/7.x/avataaars/svg?seed=Debarpon&backgroundColor=bde4a8",
	},
];

const contactMessages = {
	Keshav: [
		{ id: 1, sender: "Keshav", content: "Hey there!", timestamp: "10:00 AM" },
		{
			id: 2,
			sender: "You",
			content: "Hi Keshav! How are you?",
			timestamp: "10:01 AM",
		},
		{
			id: 3,
			sender: "Keshav",
			content: "I'm doing great! Thanks for asking.",
			timestamp: "10:02 AM",
		},
	],
	Jeehan: [
		{ id: 1, sender: "Jeehan", content: "Yo, what's up?", timestamp: "09:30 AM" },
		{
			id: 2,
			sender: "You",
			content: "Hey Jeehan! All good?",
			timestamp: "09:31 AM",
		},
		{ id: 3, sender: "Jeehan", content: "Chilling!", timestamp: "09:32 AM" },
	],
	Aditya: [
		{ id: 1, sender: "Aditya", content: "Hello!", timestamp: "11:00 AM" },
		{ id: 2, sender: "You", content: "Hi Aditya!", timestamp: "11:01 AM" },
		{
			id: 3,
			sender: "Aditya",
			content: "Ready for the meeting?",
			timestamp: "11:02 AM",
		},
	],
	Debarpon: [
		{ id: 1, sender: "Debarpon", content: "Hey!", timestamp: "08:00 AM" },
		{ id: 2, sender: "You", content: "Hi Debarpon!", timestamp: "08:01 AM" },
		{
			id: 3,
			sender: "Debarpon",
			content: "Let's catch up soon.",
			timestamp: "08:02 AM",
		},
	],
};

export default function Chat() {
	const [selectedContact, setSelectedContact] = useState(contacts[0]);
	const [messageInput, setMessageInput] = useState("");
	const [messagesByContact, setMessagesByContact] = useState(contactMessages);
	
	// Add containerRef for proper sizing
	const containerRef = useRef<HTMLDivElement>(null);

	const messages = messagesByContact[selectedContact.name] || [];

	const sendMessage = () => {
		if (!messageInput.trim()) return;
		const newMessage = {
			id: messages.length + 1,
			sender: "You",
			content: messageInput,
			timestamp: new Date().toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit",
			}),
		};
		setMessagesByContact((prev) => ({
			...prev,
			[selectedContact.name]: [...messages, newMessage],
		}));
		setMessageInput("");
	};

	const messagesEndRef = useRef<HTMLDivElement>(null);

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
		scrollToBottom();
	}, [messages]);

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			className="h-[calc(100vh-4rem)] w-full p-4"
		>
			<div className="grid grid-cols-4 gap-4 h-full">
				<Card className="col-span-1 p-4 overflow-hidden flex flex-col">
					<motion.h2
						initial={{ x: -20 }}
						animate={{ x: 0 }}
						className="text-lg font-semibold mb-4 flex items-center gap-2"
					>
						<MessageCircle className="w-5 h-5" />
						Contacts
					</motion.h2>
					<ScrollArea className="flex-1">
						<div className="space-y-2">
							{contacts.map((contact, index) => (
								<motion.div
									initial={{ x: -50, opacity: 0 }}
									animate={{ x: 0, opacity: 1 }}
									transition={{ delay: index * 0.1 }}
									key={contact.id}
									className={`flex items-center space-x-3 p-2 rounded-lg cursor-pointer hover:bg-accent transition-colors duration-200 ${
										selectedContact?.id === contact.id ? "bg-accent" : ""
									}`}
									onClick={() => setSelectedContact(contact)}
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
								>
									<Avatar>
										<AvatarImage src={contact.avatar} />
										<AvatarFallback>{contact.name[0]}</AvatarFallback>
									</Avatar>
									<span className="font-medium">{contact.name}</span>
								</motion.div>
							))}
						</div>
					</ScrollArea>
				</Card>

				<Card className="col-span-3 p-4 flex flex-col overflow-hidden">
					<AnimatePresence mode="wait">
						{selectedContact ? (
							<motion.div
								key="chat"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								className="flex flex-col h-full"
							>
								<motion.div
									initial={{ y: -20 }}
									animate={{ y: 0 }}
									className="flex items-center space-x-3 pb-4 border-b"
								>
									<Avatar>
										<AvatarImage src={selectedContact.avatar} />
										<AvatarFallback>{selectedContact.name[0]}</AvatarFallback>
									</Avatar>
									<h2 className="text-lg font-semibold">
										{selectedContact.name}
									</h2>
								</motion.div>

								<ScrollArea className="flex-grow my-4">
									<div className="space-y-4">
										<AnimatePresence>
											{messages.map((message) => (
												<motion.div
													key={message.id}
													initial={{ opacity: 0, y: 20 }}
													animate={{ opacity: 1, y: 0 }}
													exit={{ opacity: 0, scale: 0.8 }}
													className={`flex ${
														message.sender === "You"
															? "justify-end"
															: "justify-start"
													}`}
												>
													<motion.div
														whileHover={{ scale: 1.01 }}
														className={`max-w-[70%] p-3 rounded-lg ${
															message.sender === "You"
																? "bg-primary text-primary-foreground"
																: "bg-muted"
														}`}
													>
														<p>{message.content}</p>
														<span className="text-xs opacity-70">
															{message.timestamp}
														</span>
													</motion.div>
												</motion.div>
											))}
										</AnimatePresence>
										<div ref={messagesEndRef} />
									</div>
								</ScrollArea>

								<motion.div
									initial={{ y: 20 }}
									animate={{ y: 0 }}
									className="flex space-x-2"
								>
									<Input
										value={messageInput}
										onChange={(e) => setMessageInput(e.target.value)}
										placeholder="Type a message..."
										onKeyPress={(e) => e.key === "Enter" && sendMessage()}
										className="transition-all duration-200 focus:ring-2"
									/>
									<motion.div
										whileHover={{ scale: 1.05 }}
										whileTap={{ scale: 0.95 }}
									>
										<Button
											onClick={sendMessage}
											className="transition-all duration-200"
										>
											Send
										</Button>
									</motion.div>
								</motion.div>
							</motion.div>
						) : (
							<motion.div
								key="empty"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								className="flex items-center justify-center h-full"
							>
								<p className="text-muted-foreground">
									Select a contact to start chatting
								</p>
							</motion.div>
						)}
					</AnimatePresence>
				</Card>
			</div>


		</motion.div>
	);
}