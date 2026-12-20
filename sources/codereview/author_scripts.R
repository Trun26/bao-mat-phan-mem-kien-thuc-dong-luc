install.packages("english")
install.packages("scales")
install.packages("tidyverse")
install.packages("ggplot2")
install.packages("xtable")
install.packages("tidyverse")
install.packages("Hmisc")
install.packages("corrplot")
install.packages("nnet")
install.packages("reshape2")
install.packages("foreign")
install.packages("viridis")
install.packages("hrbrthemes")
install.packages("gridExtra")
install.packages("sjPlot")
install.packages("stargazer")
install.packages("writexl")
install.packages("wordcloud")
install.packages("tm")

require(foreign);require(lmtest);require(sandwich);require(oddsratio)
require(dplyr);require(effsize);require(car);require(pscl);require(pastecs)
require(MASS);require(nnet);library(effsize);library(epiR);library(ggplot2);
require(gridExtra)
require(grid)
require(lattice)
require(latticeExtra)
require(HH)
require(tm)
if(!require(rcompanion)){install.packages("rcompanion")}
if(!require(vcd)){install.packages("vcd")}
if(!require(psych)){install.packages("psych")}
if(!require(DescTools)){install.packages("DescTools")}
if(!require(epitools)){install.packages("epitools")}
library(HH)
library(rcompanion)
library(wordcloud)
library(tm)
library(rcompanion)
library("writexl")
library(english)
library(reshape)
library(ggpubr)
library(scales)
library(tidyr)
library(xtable)
library(tidyverse)
library(Hmisc)
library(corrplot)
library(haven)
library(viridis)
library(hrbrthemes)
library(reshape2)


# the following only works with RStudio! Sets working directory to source file
# location
setwd(dirname(rstudioapi::getActiveDocumentContext()$path))
# if you're using R standard, please run the following instead:
# setwd(getSrcDirectory()[1])

# load the data
results_file <- "../results/survey/survey-results.csv"

results <- (read_csv(results_file, col_names = TRUE)[-c(1,2),])

# total number of participants n=208
count(results)

# remove participants according to qualifying questions
results <- results[results$PaperID != "R79",]
results <- results[results$PaperID != "R84",]

#total number of participants n=206
count(results)

# filter out participants who do not perform code review
results_cr <- results[results$Q10 != "No",]

# total number of valid participants n=182
count(results_cr)

###### demographics ######
df <- data.frame(x=1:8, y=1, col=letters[1:8])

g <- ggplot(df, aes(x=x, y=y, color=col)) + geom_point(size=10) +
  scale_color_brewer(palette="Purples")

colors <- ggplot_build(g)$data[[1]]$colour

colors

colorsP <- c("#e79aa9","#c2c7ee", "#768be6")

results_cr$Q39 <- as.character(results_cr$Q39)
position <- as.data.frame(results_cr$Q39)
colnames(position)="Q39"

position

position$Q39[position$Q39 == "Developer, embedded applications or devices"] <- "Developer"
position$Q39[position$Q39 == "Developer, front-end"] <- "Developer"
position$Q39[position$Q39 == "Developer, back-end"] <- "Developer"
position$Q39[position$Q39 == "Developer, full-stack"] <- "Developer"
position$Q39[position$Q39 == "Developer, mobile"] <- "Developer"
position$Q39[position$Q39 == "Developer, other"] <- "Developer"
position$Q39[position$Q39 == "Engineer, manager"] <- "Manager"
position$Q39[position$Q39 == "Engineer, security"] <- "Security engineer"
position$Q39[position$Q39 == "Product manager"] <- "Manager"
position$Q39[position$Q39 == "Data scientist or machine learning specialist"] <- "Other"

position <- table(position$Q39)

position

position <- as.data.frame(position)
colnames(position) <- c("Position", "Freq")

category_order <- rev(c("Developer",
                        "DevOps specialist",
                        "Manager",
                        "Other",
                        "PhD Student",
                        "Researcher / Professor",
                        "Security engineer",
                        "System administrator"))

position$Position<- factor(position$Position, levels = category_order)

plot.position <- ggplot(position, aes(x = Position, y = Freq, label = Freq)) +
  geom_bar(stat = "identity", position = "dodge", fill = colorsP[3]) +
  geom_text(position = position_dodge(width= 0.9), vjust= 0.6, hjust = -0.3, size = 4) +
  theme_minimal() +
  theme(axis.title.x=element_blank(), axis.title.y=element_blank(),
        axis.text.x = element_blank(),
        axis.text.y =  element_text(color="black", size=12, angle=0),
        panel.grid.major.y = element_blank(),
        aspect.ratio = .5,
        legend.text=element_text(size=10)) +
  coord_flip()

gt <- ggplot_gtable(ggplot_build(plot.position))
gt$layout$clip[gt$layout$name == "panel"] <- "off"

ggsave("../results/survey/jobs.pdf", plot = gt, width = 520/72, height = 200/72, dpi = 72)


#Experience
results_cr$Q30_1 <- as.character(results_cr$Q30_1)
results_cr$Q30_2 <- as.character(results_cr$Q30_2)
results_cr$Q30_3 <- as.character(results_cr$Q30_3)

professional <- results_cr %>%
  group_by(Q30_1) %>%
  summarise(count = n())
colnames(professional) <- c("Years", "Professional Development")

professional

open.source <- results_cr %>%
  group_by(Q30_2) %>%
  summarise(count = n())
colnames(open.source) <- c("Years", "Open-source Contribution")

cr <- results_cr %>%
  group_by(Q30_3) %>%
  summarise(count = n())
colnames(cr) <- c("Years", "Code Review")

experience <- merge(open.source,professional)
experience <- merge(experience,cr)

experience.m <- melt(experience, id.vars="Years")

experience.m


experience.m$Years[experience.m$Years == "6 years or more"] <- "6 years or\nmore"

experience.m$Years <- factor(experience.m$Years,levels = c("None", "1 year or less", "2 years", "3-5 years", "6 years or\nmore"))

ggplot(experience.m, aes(Years, value, fill=variable)) +
  geom_bar(position="dodge", stat="identity", width=0.8) +
  geom_text(aes(x=Years, y=value, label = value, vjust=-0.3,),
            position = position_dodge(width=0.8),size=5) +
  scale_fill_manual(values=c(colorsP[2], colorsP[3], colorsP[1])) + theme_minimal() + labs(title="Experience") +
  theme(axis.title.x=element_blank(), axis.title.y=element_blank(),
        axis.text.x = element_text(color="black", size=18, angle=0),
        legend.title = element_blank(),
        legend.text = element_text(color="black", size=15, angle=0),
        legend.position="bottom", plot.title = element_text(size=20),
        panel.grid.major.x = element_blank())


ggsave("../results/survey/years-experience.pdf")

#Practice
results_cr$`often-design` <- as.character(results_cr$Q32_1)

`often-design` <- results_cr %>%
  group_by(`often-design`) %>%
  summarise(count = n())
colnames(`often-design`) <- c("Years", "Designing")

results_cr$`often-programming` <- as.character(results_cr$Q32_2)

`often-programming` <- results_cr %>%
  group_by(`often-programming`) %>%
  summarise(count = n())
colnames(`often-programming`) <- c("Years", "Developing")

results_cr$`often-cr` <- as.character(results_cr$Q32_3)

`often-cr` <- results_cr %>%
  group_by(`often-cr`) %>%
  summarise(count = n())
colnames(`often-cr`) <- c("Years", "Reviewing")

practice <- merge(`often-design`,`often-programming`)
practice <- merge(practice,`often-cr`)

practice.m <- melt(practice, id.vars="Years")

practice.m$Years[practice.m$Years == "Several times per week or daily"] <- "Several times per\n week or daily"
practice.m$Years[practice.m$Years == "Less than once a month"] <- "Less than once\na month"
practice.m$Years[practice.m$Years == "About once a month"] <- "About once\na month"
practice.m$Years[practice.m$Years == "About once a week"] <- "About once\na week"

practice.m$Years <- factor(practice.m$Years,levels = c("Less than once\na month", "About once\na month",
                                                       "About once\na week","Several times per\n week or daily"))

ggplot(practice.m, aes(Years, value, fill=variable)) +
  geom_bar(position="dodge", stat="identity",width=0.7) +
  geom_text(aes(x=Years, y=value, label = value, vjust=-0.3,),
            position = position_dodge(width=0.7), vjust=-0.3, hjust=0.5,size=5) +
  #geom_text(aes(x=Years, y=value, label = value, vjust=3.5),
  #          position = position_dodge(width=0.9), size=2.5) +
  scale_fill_manual(values=c(colorsP[2], colorsP[3], colorsP[1])) + theme_minimal() + labs(title="Practice") +
  theme(axis.title.x=element_blank(), axis.title.y=element_blank(),
        axis.text.x = element_text(color="black", size=18, angle=0),
        legend.title = element_blank(),
        legend.text = element_text(color="black", size=15, angle=0),
        legend.position="bottom", plot.title = element_text(size=20),
        panel.grid.major.x = element_blank())

ggsave("../results/survey/years-practice.pdf")

###### Likert scales #######

category_order <- c("Strongly agree",
                    "Agree",
                    "Neither agree nor disagree",
                    "Disagree",
                    "Strongly disagree",
                    "Not applicable")


myPanelFunc <- function(...){
  panel.likert(...)
  vals <- list(...)
  DF <- data.frame(x=vals$x, y=vals$y, groups=vals$groups)
  
  ### some convoluted calculations here...
  grps <- as.character(DF$groups)
  for(i in 1:length(origNames)){
    grps <- sub(paste0('^',origNames[i]),i,grps)
  }
  
  DF <- DF[order(DF$y,grps),]
  
  DF$correctX <- ave(DF$x,DF$y,FUN=function(x){
    x[x < 0] <- rev(cumsum(rev(x[x < 0]))) - x[x < 0]/2
    x[x > 0] <- cumsum(x[x > 0]) - x[x > 0]/2
    return(x)
  })
  
  subs <- sub(' Positive$','',DF$groups)
  collapse <- subs[-1] == subs[-length(subs)] & DF$y[-1] == DF$y[-length(DF$y)]
  DF$abs <- abs(DF$x)
  DF$abs[c(collapse,FALSE)] <- DF$abs[c(collapse,FALSE)] + DF$abs[c(FALSE,collapse)]
  DF$correctX[c(collapse,FALSE)] <- 0
  DF <- DF[c(TRUE,!collapse),]
  
  DF$perc <- ave(DF$abs,DF$y,FUN=function(x){x})
  ###
  
  panel.text(x=DF$correctX, y=DF$y, DF$perc, cex=0.7)
}

origNames <- colnames(likert.table)

likertColors <- c(likertColor(nc=5, ReferenceZero=3))#, "#FFDCF0")
likertColors

my.settings <- list(
  par.main.text = list(font = 2, fontface=2))

results_cr <- results[results$Q10 != "No",]

results_cr$Q42_1 <- as.character(results_cr$Q42_1)
results_cr$Q42_2 <- as.character(results_cr$Q42_2)
results_cr$Q42_3 <- as.character(results_cr$Q42_3)
results_cr$Q42_4 <- as.character(results_cr$Q42_4)
results_cr$Q42_5 <- as.character(results_cr$Q42_5)
results_cr$Q42_6 <- as.character(results_cr$Q42_6)
results_cr$Q42_7 <- as.character(results_cr$Q42_7)
results_cr$Q42_8 <- as.character(results_cr$Q42_8)

q1 <- "I can decide what aspects/issues I\nwant to inspect during code reviews"
q2 <- "I always consider security\nduring code reviews"
q3 <- "When I suggest something, I think\nabout its security implications"
q4 <- "It is my responsibility to look for\nvulnerabilities during code reviews"
q5 <- "I look for specific types of security\nissues during code reviews"
q6 <- "The code changes I review might\nbe affected by vulnerabilities"
q7 <- "Security experts review\nmy code changes"
q8 <- "The application I mainly\ndevelop is security-sensitive"

Q42_1 <- results_cr %>%
  group_by(Q42_1) %>%
  summarise(count = n())
colnames(Q42_1) <- c("Freq", q1)

results_cr$Q42_1 <- as.character(results_cr$Q42_1)

Q42_2 <- results_cr %>%
  group_by(Q42_2) %>%
  summarise(count = n())
colnames(Q42_2) <- c("Freq", q2)

Q42_3 <- results_cr %>%
  group_by(Q42_3) %>%
  summarise(count = n())
colnames(Q42_3) <- c("Freq", q3)

Q42_4 <- results_cr %>%
  group_by(Q42_4) %>%
  summarise(count = n())
colnames(Q42_4) <- c("Freq", q4)

Q42_5 <- results_cr %>%
  group_by(Q42_5) %>%
  summarise(count = n())
colnames(Q42_5) <- c("Freq", q5)

Q42_6 <- results_cr %>%
  group_by(Q42_6) %>%
  summarise(count = n())
colnames(Q42_6) <- c("Freq", q6)

Q42_7 <- results_cr %>%
  group_by(Q42_7) %>%
  summarise(count = n())
colnames(Q42_7) <- c("Freq", q7)

Q42_8 <- results_cr %>%
  group_by(Q42_8) %>%
  summarise(count = n())
colnames(Q42_8) <- c("Freq", q8)

frequency.cr.practice <- merge(Q42_1,Q42_2)
frequency.cr.practice <- merge(frequency.cr.practice,Q42_3)
frequency.cr.practice <- merge(frequency.cr.practice,Q42_4)
frequency.cr.practice <- merge(frequency.cr.practice,Q42_5)
frequency.cr.practice <- merge(frequency.cr.practice,Q42_6)
frequency.cr.practice <- merge(frequency.cr.practice,Q42_7)
frequency.cr.practice <- merge(frequency.cr.practice,Q42_8)

frequency.cr.practice <- melt(frequency.cr.practice, id.vars="Freq")

frequency.cr.practice$Freq<- factor(frequency.cr.practice$Freq, levels = category_order)

frequency.cr.practice <- frequency.cr.practice %>% arrange(factor(Freq, levels = category_order),
                                                           factor(variable, c(c(q3,
                                                                                q6,
                                                                                q8,
                                                                                q7,
                                                                                q4,
                                                                                q5,
                                                                                q1,
                                                                                q2))))

frequency.cr.practice

likert.table<-dcast(frequency.cr.practice,variable~Freq,value.var = "value")

likert.table <- dplyr::select(likert.table, -"Not applicable")

pdf("../results/survey/likert-practice.pdf",
    height=5, width=8)

likert(variable ~ .,data=likert.table,ylab=NULL, ReferenceZero=3,
       col = likertColors,
       main = list("(1) Please rate the following statements about your code review practices:",x=unit(.55, "npc")),
       xlim=c(-160, -140, -120, -100,-80,-40,-20,0,20,40,60,80,100, 120, 140, 160), strip=FALSE,
       panel=myPanelFunc,
       par.settings=my.settings,
       xlab=NULL,
       auto.key = FALSE)

dev.off()


results_cr <- results[results$Q10 != "No",]

results_cr$Q44_1 <- as.character(results_cr$Q44_1)
results_cr$Q44_2 <- as.character(results_cr$Q44_2)
results_cr$Q44_3 <- as.character(results_cr$Q44_3)
results_cr$Q44_4 <- as.character(results_cr$Q44_4)
results_cr$Q44_5 <- as.character(results_cr$Q44_5)
results_cr$Q44_6 <- as.character(results_cr$Q44_6)
results_cr$Q44_7 <- as.character(results_cr$Q44_7)

q1 <- "The company/project has become more\nsecurity-aware over the past years"
q2 <- "The security of the application is one\nof the company/project's main concerns"
q3 <- "Developers are responsible for ensuring\nsecurity during code reviews"
q4 <- "The company/project has a security team"
q5 <- "Developers who perform secure code\nreviews are acknowledged\nby the company/project leaders"
q6 <- "The company/project provides security\ntrainings"
q7 <- "The company/project allows developers\nto acquire security skills\nby themselves during work hours"

Q44_1 <- results_cr %>%
  group_by(Q44_1) %>%
  summarise(count = n())
colnames(Q44_1) <- c("Freq", q1)

results_cr$Q44_1 <- as.character(results_cr$Q44_1)

Q44_2 <- results_cr %>%
  group_by(Q44_2) %>%
  summarise(count = n())
colnames(Q44_2) <- c("Freq", q2)

Q44_3 <- results_cr %>%
  group_by(Q44_3) %>%
  summarise(count = n())
colnames(Q44_3) <- c("Freq", q3)

Q44_4 <- results_cr %>%
  group_by(Q44_4) %>%
  summarise(count = n())
colnames(Q44_4) <- c("Freq", q4)

Q44_5 <- results_cr %>%
  group_by(Q44_5) %>%
  summarise(count = n())
colnames(Q44_5) <- c("Freq", q5)

Q44_6 <- results_cr %>%
  group_by(Q44_6) %>%
  summarise(count = n())
colnames(Q44_6) <- c("Freq", q6)

Q44_7 <- results_cr %>%
  group_by(Q44_7) %>%
  summarise(count = n())
colnames(Q44_7) <- c("Freq", q7)

frequency.company <- merge(Q44_1,Q44_2)
frequency.company <- merge(frequency.company,Q44_3)
frequency.company <- merge(frequency.company,Q44_4)
frequency.company <- merge(frequency.company,Q44_5)
frequency.company <- merge(frequency.company,Q44_6)
frequency.company <- merge(frequency.company,Q44_7)

frequency.company <- melt(frequency.company, id.vars="Freq")

frequency.company$Freq<- factor(frequency.company$Freq, levels = category_order)

frequency.company <- frequency.company %>% arrange(factor(Freq, levels = category_order),
                                                   factor(variable, c(c(q3,
                                                                        q5,
                                                                        q7,
                                                                        q4,
                                                                        q1,
                                                                        q6,
                                                                        q2))))

frequency.company

likert.table<-dcast(frequency.company,variable~Freq,value.var = "value")

likert.table <- dplyr::select(likert.table, -"Not applicable")

pdf("../results/survey/likert-company.pdf",
    height=5, width=8)

likert(variable ~ .,data=likert.table,ylab=NULL, ReferenceZero=3,
       col = likertColors,
       main = list("(2) Please rate the following statements about the company/project\nyou mainly develop for:",x=unit(.55, "npc")),
       xlim=c(-160, -140, -120, -100,-80,-40,-20,0,20,40,60,80,100, 120, 140, 160), strip=FALSE,
       panel=myPanelFunc,
       par.settings=my.settings,
       xlab=NULL,
       auto.key = FALSE)

dev.off()

results_cr <- results[results$Q10 != "No",]

results_cr$Q25_1 <- as.character(results_cr$Q25_1)
results_cr$Q25_2 <- as.character(results_cr$Q25_2)
results_cr$Q25_3 <- as.character(results_cr$Q25_3)
results_cr$Q25_4 <- as.character(results_cr$Q25_4)

q1 <- "It is challenging to include\nsecurity in code reviews"
q2 <- "It is challenging to include security in\ndevelopment activities other\nthan code review"
q3 <- "Companies need to support more secure\npractices during the development process"
q4 <- "It is part of the developer's job to\nensure the security of the application"

Q25_1 <- results_cr %>%
  group_by(Q25_1) %>%
  summarise(count = n())
colnames(Q25_1) <- c("Freq", q1)

results_cr$Q25_1 <- as.character(results_cr$Q25_1)

Q25_2 <- results_cr %>%
  group_by(Q25_2) %>%
  summarise(count = n())
colnames(Q25_2) <- c("Freq", q2)

Q25_3 <- results_cr %>%
  group_by(Q25_3) %>%
  summarise(count = n())
colnames(Q25_3) <- c("Freq", q3)

Q25_4 <- results_cr %>%
  group_by(Q25_4) %>%
  summarise(count = n())
colnames(Q25_4) <- c("Freq", q4)

frequency.experience <- merge(Q25_1,Q25_2,all = TRUE)
frequency.experience <- merge(frequency.experience,Q25_3,all = TRUE)
frequency.experience <- merge(frequency.experience,Q25_4,all = TRUE)

frequency.experience[is.na(frequency.experience)] <- 0

frequency.experience <- melt(frequency.experience, id.vars="Freq")

frequency.experience$Freq<- factor(frequency.experience$Freq, levels = category_order)

frequency.experience <- frequency.experience %>% arrange(factor(Freq, levels = category_order),
                                                         factor(variable, c(q4,
                                                                            q2,
                                                                            q1,
                                                                            q3)))

frequency.experience


likert.table<-dcast(frequency.experience,variable~Freq,value.var = "value")

likert.table <- dplyr::select(likert.table, -"Not applicable")

pdf("../results/survey/likert-experience.pdf",
    height=3.5, width=8)

likert(variable ~ .,data=likert.table,ylab=NULL, ReferenceZero=3,
       col = likertColors,
       main = list("(3) Please rate the following statements based on your experience:",x=unit(.55, "npc")),
       xlim=c(-160, -140, -120, -100,-80,-40,-20,0,20,40,60,80,100, 120, 140, 160), strip=FALSE,
       panel=myPanelFunc,
       par.settings=my.settings,
       xlab=NULL,
       auto.key=list(columns = 3))

dev.off()


###########################
###### card sorting ######
cards_file <- "../results/survey/cardsorting_chall.csv"

cards <- (read_csv(cards_file, col_names = TRUE)[-c(1,2),])


cards$cards[cards$cards == "lack of application's components/domain knowledge"] <- "lack of codebase knowledge"
cards$cards[cards$cards == "lack of application's design knowledge"] <- "lack of codebase knowledge"

cards$cards[cards$cards == "lack of security knowledge"] <- "insufficient security knowledge/training"
cards$cards[cards$cards == "not a security expert"] <- "insufficient security knowledge/training"
cards$cards[cards$cards == "lack of security training"] <- "insufficient security knowledge/training"

cards$cards[cards$cards == "time consuming"] <- "lack of time"
cards$cards[cards$cards == "code review workload"] <- "lack of time"

cards$cards[cards$cards == "infinit amount of vulnerabilities"] <- "ever changing large set of vulnerabilities"
cards$cards[cards$cards == "new vulnerabilities every day"] <- "ever changing large set of vulnerabilities"

cards$cards[cards$cards == "difficult subject"] <- "vulnerabilities are subtle and difficult to catch"
cards$cards[cards$cards == "vulnerabilities are subtle/not obvious"] <- "vulnerabilities are subtle and difficult to catch"
cards$cards[cards$cards == "best practices are not enough"] <- "vulnerabilities are subtle and difficult to catch"

cards$cards[cards$cards == "lack of code understandability"] <- "code complexity and low understandability"
cards$cards[cards$cards == "code complexity"] <- "code complexity and low understandability"

#cards$cards[cards$cards == "security was not considered at the beginning"] <- "security was not considered\nat the beginning"

cards$cards[cards$cards == "unclear security requirements"] <- "unclear security requirements/responsibilities"
cards$cards[cards$cards == "questions on security responsibility"] <- "unclear security requirements/responsibilities"

cards$cards[cards$cards == "lack of fundings"] <- "lack of resources"
cards$cards[cards$cards == "lack of tooling"] <- "lack of resources"

cards.table <- as.data.frame(table(cards$cards))

colnames(cards.table) <- c("Challenges", "Freq")


plot.cards <- ggplot(cards.table, aes(x = reorder(Challenges, Freq), y = Freq, label = Freq)) +
  geom_bar(stat = "identity", cards.table = "dodge", fill = colorsP[3]) +
  geom_text(cards.table = position_dodge(width= 0.8), vjust= 0.6, hjust = -0.3, size = 4) +
  theme_minimal() +
  theme(axis.title.x=element_blank(), axis.title.y=element_blank(),
        axis.text.x = element_blank(),
        axis.text.y =  element_text(color="black", size=12, angle=0),
        panel.grid.major.y = element_blank(),
        aspect.ratio = 1.5,
        legend.text=element_text(size=10)) +
  coord_flip()

gt <- ggplot_gtable(ggplot_build(plot.cards))

gt$layout$clip[gt$layout$name == "panel"] <- "off"

ggsave("../paper/figs/cards_chall.pdf", plot = gt,  width = 450/72, height = 280/72, dpi = 72)


##########################

##### Latex commands #####

#The following commands will generate latex commands used in the paper
#the commands represent all numbers related to the results of the survey

fileConn<-file("../results/latex/commands-R.tex", "w")

total.participants.complete <- count(results)
total.participants.survey <- count(results_cr)
total.no.cr <- count(results[results$Q10 == "No",])

total.employed <- count(filter(results_cr, grepl("Employed", results_cr$Q28...47, ignore.case = TRUE)))
total.unemployed <- count(filter(results_cr, grepl("Unemployed", results_cr$Q28...47, ignore.case = TRUE)))
total.student <- count(filter(results_cr, grepl("Student", results_cr$Q28...47, ignore.case = TRUE)))
total.independent.contractor <- count(filter(results_cr,
                                             grepl("Independent contractor, freelancer, or self-employed", results_cr$Q28...47, ignore.case = TRUE)))

write(paste0("\\newcommand{\\numComplete}{", total.participants.complete, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numParticipantsSurvey}{", total.participants.survey, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numParticipantsNoCR}{", total.no.cr, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numEmployed}{", total.employed, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numStudents}{", total.unemployed, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numIndependentContractor}{", total.student, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numUnemployed}{", total.independent.contractor, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.dev.embbeded <-  count(results_cr %>% filter(results_cr$Q39 == "Developer, embedded applications or devices"))
total.dev.front <-  count(results_cr %>% filter(results_cr$Q39 == "Developer, front-end"))
total.dev.back <-  count(results_cr %>% filter(results_cr$Q39 == "Developer, back-end"))
total.dev.full <-  count(results_cr %>% filter(results_cr$Q39 == "Developer, full-stack"))
total.dev.mobile <-  count(results_cr %>% filter(results_cr$Q39 == "Developer, mobile"))
total.dev.other <-  count(results_cr %>% filter(results_cr$Q39 == "Developer, other"))
total.manager <-  count(results_cr %>% filter(results_cr$Q39 == "Engineer, manager" | results_cr$Q39 == "Product manager"))
total.engineer.security <-  count(results_cr %>% filter(results_cr$Q39 == "Engineer, security"))
total.data.scientist <-  count(results_cr %>% filter(results_cr$Q39 == "Data scientist or machine learning specialist"))

total.devs <- total.dev.embbeded+total.dev.front+total.dev.back+total.dev.full+total.dev.mobile+total.dev.other
per.devs <- total.devs / total.participants.survey * 100

per.devs <- round(total.devs  / total.participants.survey * 100)

write(paste0("\\newcommand{\\devs}{", total.devs, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perDevs}{", per.devs, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

write(paste0("\\newcommand{\\numDevsEmbbeded}{", total.dev.embbeded, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numDevsFront}{", total.dev.front, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numDevsBack}{", total.dev.back, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numDevsFull}{", total.dev.full, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numDevsMobile}{", total.dev.mobile, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\numDevsOther}{", total.dev.other, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.experience.over.three.years = professional$`Professional Development`[professional$Years == "3-5 years"] + professional$`Professional Development`[professional$Years == "6 years or more"]
per.experience.over.three.years <- round(total.experience.over.three.years  / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalExperienceOverThree}{", total.experience.over.three.years, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perExperienceOverThree}{", per.experience.over.three.years, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.often.cr = `often-cr`$Reviewing[`often-cr`$Years == "Several times per week or daily"]
per.often.cr <- round(total.often.cr  / total.participants.survey * 100)
#
total.often.design = `often-design`$Designing[`often-design`$Years == "Several times per week or daily"]
per.often.design <- round(total.often.design  / total.participants.survey * 100)

total.often.programming = `often-programming`$Developing[`often-programming`$Years == "Several times per week or daily"]
per.often.programming <- round(total.often.programming  / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalOftenCR}{", total.often.cr, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perOftenCR}{", per.often.cr, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

write(paste0("\\newcommand{\\totalOftenDesign}{", total.often.design, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perOftenDesign}{", per.often.design, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

write(paste0("\\newcommand{\\totalOftenProgramming}{", total.often.programming, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perOftenProgramming}{", per.often.programming, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

#######

cr_job <- results_cr %>%
  group_by(Q10) %>%
  summarise(count = n())

cr.value <- cr_job$count[cr_job$Q10 == "Yes, because I see value in code review"]
per.cr.value <- round(cr.value  / total.participants.survey * 100)
cr.told <- cr_job$count[cr_job$Q10 == "Yes, because I was told to do so"]
per.cr.told <- round(cr.told  / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalCRvalue}{", cr.value, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\totalCRtold}{", cr.told, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perCRvalue}{", per.cr.value, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perCRtold}{", per.cr.told, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

issues.security <- count(filter(results_cr, grepl("Security", results_cr$Q13, ignore.case = TRUE))) + count(filter(results_cr, grepl("vulnerabilities", results_cr$Q13, ignore.case = TRUE)))
write(paste0("\\newcommand{\\totalIssuesSecurity}{", issues.security, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

issues.bugs <- count(filter(results_cr, grepl("bugs", results_cr$Q13, ignore.case = TRUE)))
issues.performance <- count(filter(results_cr, grepl("performance", results_cr$Q13, ignore.case = TRUE)))
per.performance <- round (issues.performance / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalIssuesBugs}{", issues.bugs, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\totalIssuesPerformance}{", issues.performance, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perPerformance}{", per.performance, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

familiar.security <- count(results_cr %>% filter(results_cr$Q19=="Yes"))
familiar.not.security <- count(results_cr %>% filter(results_cr$Q19!="Yes"))
write(paste0("\\newcommand{\\totalFamiliarSecurity}{", familiar.security, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\totalNotFamiliarSecurity}{", familiar.not.security, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

reported.security <- count(results_cr %>% filter(results_cr$Q29=="Yes"))
write(paste0("\\newcommand{\\totalReported}{", reported.security, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

always.consider.strong.or.agree1 <- results_cr %>% filter(results_cr$Q42_2=="Agree" | results_cr$Q42_2=="Strongly agree")
always.consider.strong.or.agree <- count(always.consider.strong.or.agree1)

write(paste0("\\newcommand{\\totalAlwaysConsiderAgreeOrStrongly}{", always.consider.strong.or.agree, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

sensitive.strong.or.agree <- results_cr %>% filter(results_cr$Q42_8=="Agree" | results_cr$Q42_8=="Strongly agree")
sensitive.strong.or.agree <- count(sensitive.strong.or.agree)
per.sensitive.strong.or.agree <- round (sensitive.strong.or.agree / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalSensitiveAgreeOrStrongly}{", sensitive.strong.or.agree, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perSensitiveAgreeOrStrongly}{", per.sensitive.strong.or.agree, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

can.decide.strong.or.agree <- results_cr %>% filter(results_cr$Q42_1=="Agree" | results_cr$Q42_1=="Strongly agree")
total.can.decide.strong.or.agree <- count(can.decide.strong.or.agree)

per.can.decide.strong.or.agree <- round (total.can.decide.strong.or.agree / total.participants.survey * 100)

total.always.strong.or.agree.and.mentionedSecurity <-
  filter(always.consider.strong.or.agree1, grepl("Security", always.consider.strong.or.agree1$Q13, ignore.case = TRUE))
total.always.strong.or.agree.and.mentionedSecurity <- count(total.always.strong.or.agree.and.mentionedSecurity) + count(filter(always.consider.strong.or.agree1, grepl("vulnerabilities", always.consider.strong.or.agree1$Q13, ignore.case = TRUE)))

write(paste0("\\newcommand{\\totalCanDecideAgreeOrStrongly}{", total.can.decide.strong.or.agree, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perCanDecideAgreeOrStrongly}{", per.can.decide.strong.or.agree, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

write(paste0("\\newcommand{\\totalAlwaysAgreeOrStronglyMentionedSecurity}{", as.english(round(as.numeric(total.always.strong.or.agree.and.mentionedSecurity))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.affected.strong.or.agree <- count(results_cr %>% filter(results_cr$Q42_6=="Agree" | results_cr$Q42_1=="Strongly agree"))
per.affected.strong.or.agree <- round (total.affected.strong.or.agree / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalAffectedStrongOrAgree}{", total.affected.strong.or.agree, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perAffectedStrongOrAgree}{", per.affected.strong.or.agree, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.security.review.strong.or.agree <- count(results_cr %>% filter(results_cr$Q42_7=="Agree" | results_cr$Q42_7=="Strongly agree"))
per.security.review.strong.or.agree <- round (total.security.review.strong.or.agree / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalSecReviewStrongOrAgree}{", total.security.review.strong.or.agree, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perSecReviewtrongOrAgree}{", per.security.review.strong.or.agree, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.look.strong.or.agree <- count(results_cr %>% filter(results_cr$Q42_4=="Agree" | results_cr$Q42_1=="Strongly agree"))
per.look.strong.or.agree <- round (total.affected.strong.or.agree / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalLookStrongOrAgree}{", total.look.strong.or.agree, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perLookStrongOrAgree}{", per.look.strong.or.agree, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.dev.respon.strong.or.agree <- count(results_cr %>% filter(results_cr$Q44_3=="Agree" | results_cr$Q44_3=="Strongly agree"))
per.dev.respon.or.agree <- round (total.dev.respon.strong.or.agree / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalDevRespStrongOrAgree}{", total.dev.respon.strong.or.agree, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perDevRespOrAgree}{", per.dev.respon.or.agree, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.challenges.cr <- count(results_cr %>% filter(results_cr$Q25_1=="Agree" | results_cr$Q25_1=="Strongly agree"))
per.challenges.cr <- round (total.challenges.cr / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalChallCRStrongOrAgree}{", total.challenges.cr, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perChallCROrAgree}{", per.challenges.cr, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.challenges.all <- count(results_cr %>% filter(results_cr$Q25_2=="Agree" | results_cr$Q25_2=="Strongly agree"))
per.challenges.all <- round (total.challenges.all / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalChallAllStrongOrAgree}{", total.challenges.all, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perChallAllRespOrAgree}{", per.challenges.all, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")


total.has.security.team <- count(results_cr %>% filter(results_cr$Q44_4=="Agree" | results_cr$Q44_4=="Strongly agree"))
per.has.security.team <- round (total.has.security.team / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalHasSecurityTeam}{", total.has.security.team, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perHasSecurityTeam}{", per.has.security.team, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")


total.ack <- count(results_cr %>% filter(results_cr$Q44_5=="Agree" | results_cr$Q44_5=="Strongly agree"))
per.ack <- round (total.ack / total.participants.survey * 100)

total.not.ack <- count(results_cr %>% filter(results_cr$Q44_5!="Agree" & results_cr$Q44_5!="Strongly agree" & results_cr$Q44_5!="Not applicable"))
per.not.ack <- round (total.not.ack / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalACK}{", total.ack, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perACK}{", per.ack, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

write(paste0("\\newcommand{\\totalNotACK}{", total.not.ack, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perNotACK}{", per.not.ack, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.domore <- count(results_cr %>% filter(results_cr$Q25_3=="Agree" | results_cr$Q25_3=="Strongly agree"))
per.domore <- round (total.domore / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalDoMore}{", total.domore, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perDoMore}{", per.domore, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.main.concern <- count(results_cr %>% filter(results_cr$Q44_2=="Agree" | results_cr$Q44_2=="Strongly agree"))
per.main.concern <- round (total.main.concern / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalMainConcern}{", total.main.concern, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perMainConcern}{", per.main.concern, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.provides.security <- count(results_cr %>% filter(results_cr$Q44_6=="Agree" | results_cr$Q44_6=="Strongly agree"))
per.provides.security <- round (total.provides.security / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalProvidesSecurity}{", total.provides.security, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perProvidesSecurity}{", per.provides.security, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.allows.training <- count(results_cr %>% filter(results_cr$Q44_7=="Agree" | results_cr$Q44_7=="Strongly agree"))
per.allows.training <- round (total.allows.training / total.participants.survey * 100)

write(paste0("\\newcommand{\\totalAllowsTraining}{", total.allows.training, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")
write(paste0("\\newcommand{\\perAllowsTraining}{", per.allows.training, "\\%\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.lack.knowledge <- cards.table$Freq[cards.table$Challenges == "insufficient security knowledge/training"]
write(paste0("\\newcommand{\\totalChallLackKnowledge}{", total.chall.lack.knowledge, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.cr.limitations <- cards.table$Freq[cards.table$Challenges == "code review limitation"]
write(paste0("\\newcommand{\\totalChallCRlimitations}{", as.english(round(as.numeric(total.chall.cr.limitations))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.awareness <- cards.table$Freq[cards.table$Challenges == "lack of security awareness"]
write(paste0("\\newcommand{\\totalChallAwareness}{", as.english(round(as.numeric(total.chall.awareness))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.codebase <- cards.table$Freq[cards.table$Challenges == "lack of codebase knowledge"]
write(paste0("\\newcommand{\\totalChallCodebase}{", as.english(round(as.numeric(total.chall.codebase))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.third <- cards.table$Freq[cards.table$Challenges == "use of third-party libraries"]
write(paste0("\\newcommand{\\totalChallThird}{", as.english(round(as.numeric(total.chall.third))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.subtle <- cards.table$Freq[cards.table$Challenges == "vulnerabilities are subtle and difficult to catch"]
write(paste0("\\newcommand{\\totalChallSubtle}{", as.english(round(as.numeric(total.chall.subtle))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.time <- cards.table$Freq[cards.table$Challenges == "lack of time"]
write(paste0("\\newcommand{\\totalChallTime}{", as.english(round(as.numeric(total.chall.time))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.interest <- cards.table$Freq[cards.table$Challenges == "lack of interest in security"]
write(paste0("\\newcommand{\\totalChallInterest}{", as.english(round(as.numeric(total.chall.interest))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.resources <- cards.table$Freq[cards.table$Challenges == "lack of resources"]
write(paste0("\\newcommand{\\totalChallResources}{", as.english(round(as.numeric(total.chall.resources))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.mit.training <- count(filter(results_cr, grepl("Training", results_cr$Q40...45, ignore.case = TRUE)))
write(paste0("\\newcommand{\\totalChallMitTraining}{", as.english(round(as.numeric(total.chall.mit.training))), "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

total.chall.mit.tools <- count(filter(results_cr, grepl("tool", results_cr$Q40...45, ignore.case = TRUE)))
write(paste0("\\newcommand{\\totalChallMitTool}{", total.chall.mit.tools, "\\xspace}"), file=fileConn, append=TRUE,sep = "\n")

close(fileConn)

